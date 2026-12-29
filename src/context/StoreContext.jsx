import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { COUPONS, SCOOTERS } from '../data/scooters';

const STORAGE_KEY = 'yantrashree_ev_store_v1';

const defaultState = {
  cart: [],
  wishlist: ['model-1'],
  compare: ['model-1', 'model-s', 'model-x'],
  appliedCoupon: null,
  orders: [],
  bookings: [],
  userReviews: {},
  newsletterSubscribers: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
    };
  } catch {
    return defaultState;
  }
}

function storeReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { scooterId, colorName, colorHex, image, visual, isAccessory, price, name, slug, quantity = 1 } = action.payload;
      const key = `${scooterId}__${colorName}`;
      const existing = state.cart.find((item) => item.key === key);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          ),
        };
      }
      return {
        ...state,
        cart: [
          ...state.cart,
          { key, scooterId, colorName, colorHex, image, visual, isAccessory, price, name, slug, quantity },
        ],
      };
    }
    case 'UPDATE_QTY': {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, cart: state.cart.filter((item) => item.key !== key) };
      }
      return {
        ...state,
        cart: state.cart.map((item) => (item.key === key ? { ...item, quantity } : item)),
      };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.key !== action.payload) };
    case 'CLEAR_CART':
      return { ...state, cart: [], appliedCoupon: null };
    case 'APPLY_COUPON':
      return { ...state, appliedCoupon: action.payload };
    case 'REMOVE_COUPON':
      return { ...state, appliedCoupon: null };
    case 'TOGGLE_WISHLIST': {
      const id = action.payload;
      const exists = state.wishlist.includes(id);
      return {
        ...state,
        wishlist: exists ? state.wishlist.filter((x) => x !== id) : [...state.wishlist, id],
      };
    }
    case 'TOGGLE_COMPARE': {
      const id = action.payload;
      if (state.compare.includes(id)) {
        return { ...state, compare: state.compare.filter((x) => x !== id) };
      }
      if (state.compare.length >= 3) {
        return { ...state, compare: [...state.compare.slice(1), id] };
      }
      return { ...state, compare: [...state.compare, id] };
    }
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        cart: [],
        appliedCoupon: null,
      };
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [action.payload, ...state.bookings],
      };
    case 'ADD_REVIEW': {
      const { scooterId, review } = action.payload;
      const current = state.userReviews[scooterId] || [];
      return {
        ...state,
        userReviews: {
          ...state.userReviews,
          [scooterId]: [review, ...current],
        },
      };
    }
    case 'ADD_SUBSCRIBER': {
      const email = action.payload;
      if (state.newsletterSubscribers.includes(email)) return state;
      return {
        ...state,
        newsletterSubscribers: [...state.newsletterSubscribers, email],
      };
    }
    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, undefined, loadState);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const showToast = (message, tone = 'default') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (scooter, color, quantity = 1, openDrawer = true) => {
    const selectedColor = color || scooter.colors[0];
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        scooterId: scooter.id,
        slug: scooter.slug,
        name: scooter.name,
        price: scooter.price,
        colorName: selectedColor.name,
        colorHex: selectedColor.hex,
        image: selectedColor.image,
        isAccessory: false,
        quantity,
      },
    });
    showToast(`${scooter.name} (${selectedColor.name}) added to cart`, 'success');
    if (openDrawer) setCartOpen(true);
  };

  const addAccessoryToCart = (acc, quantity = 1, openDrawer = true) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        scooterId: acc.id,
        slug: acc.slug,
        name: acc.name,
        price: acc.price,
        colorName: acc.color,
        colorHex: acc.hex,
        image: null,
        visual: acc.visual,
        isAccessory: true,
        quantity,
      },
    });
    showToast(`${acc.name} added to cart`, 'success');
    if (openDrawer) setCartOpen(true);
  };

  const updateCartQty = (key, quantity) => {
    dispatch({ type: 'UPDATE_QTY', payload: { key, quantity } });
  };

  const removeFromCart = (key) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: key });
    showToast('Item removed from cart');
  };

  const applyCoupon = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    const coupon = COUPONS[normalized];
    if (!coupon) {
      showToast('Invalid coupon code. Try EVSAVE10 or GREEN500.', 'error');
      return false;
    }
    dispatch({ type: 'APPLY_COUPON', payload: coupon });
    showToast(`Coupon ${coupon.code} applied!`, 'success');
    return true;
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
    showToast('Coupon removed');
  };

  const toggleWishlist = (scooterId) => {
    const scooter = SCOOTERS.find((s) => s.id === scooterId);
    const removing = state.wishlist.includes(scooterId);
    dispatch({ type: 'TOGGLE_WISHLIST', payload: scooterId });
    if (scooter) {
      showToast(
        removing ? `${scooter.name} removed from wishlist` : `${scooter.name} saved to wishlist`,
        removing ? 'default' : 'success'
      );
    }
  };

  const toggleCompare = (scooterId) => {
    const scooter = SCOOTERS.find((s) => s.id === scooterId);
    const removing = state.compare.includes(scooterId);
    dispatch({ type: 'TOGGLE_COMPARE', payload: scooterId });
    if (scooter) {
      showToast(
        removing
          ? `${scooter.name} removed from compare`
          : `${scooter.name} added to compare (${Math.min(state.compare.length + 1, 3)}/3)`,
        'success'
      );
    }
  };

  const placeOrder = (orderDetails) => {
    const orderId = `YT-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
      items: state.cart,
      ...orderDetails,
    };
    dispatch({ type: 'ADD_ORDER', payload: newOrder });
    showToast(`Order ${orderId} confirmed!`, 'success');
    return newOrder;
  };

  const addBooking = (bookingDetails) => {
    const bookingId = `TR-${Math.floor(10000 + Math.random() * 90000)}`;
    const booking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      status: 'Scheduled',
      ...bookingDetails,
    };
    dispatch({ type: 'ADD_BOOKING', payload: booking });
    showToast(`Test ride ${bookingId} booked!`, 'success');
    return booking;
  };

  const addReview = (scooterId, reviewInput) => {
    const review = {
      id: `ur-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      ...reviewInput,
    };
    dispatch({ type: 'ADD_REVIEW', payload: { scooterId, review } });
    showToast('Thank you! Your review has been published.', 'success');
  };

  const subscribeNewsletter = (email) => {
    dispatch({ type: 'ADD_SUBSCRIBER', payload: email });
    showToast('Welcome to Yantrashree updates!', 'success');
  };

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  if (state.appliedCoupon && subtotal > 0) {
    discount =
      state.appliedCoupon.type === 'percent'
        ? Math.round((subtotal * state.appliedCoupon.value) / 100)
        : Math.min(state.appliedCoupon.value, subtotal);
  }
  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.05); // 5% EV concessional GST
  const shipping = subtotal > 0 ? 0 : 0;
  const total = taxableAmount + gst + shipping;

  return (
    <StoreContext.Provider
      value={{
        ...state,
        cartCount,
        subtotal,
        discount,
        gst,
        shipping,
        total,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        toasts,
        showToast,
        addToCart,
        addAccessoryToCart,
        updateCartQty,
        removeFromCart,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        toggleCompare,
        placeOrder,
        addBooking,
        addReview,
        subscribeNewsletter,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
