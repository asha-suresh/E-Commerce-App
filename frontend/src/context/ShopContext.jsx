import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as cartApi from '../api/cartApi';
import * as wishlistApi from '../api/wishlistApi';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import { lineView } from '../utils';

const ShopContext = createContext(null);
const empty = { items: [], loading: false, error: null, loaded: false };

/** Cart and wishlist state, shared by the header badges, product cards and the cart/wishlist pages. */
export function ShopProvider({ children }) {
  const { isAuthenticated, ensureUserId } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(empty);
  const [wishlist, setWishlist] = useState(empty);
  const [busy, setBusy] = useState({}); // productId -> 'cart' | 'wish'

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return setCart(empty);
    setCart((c) => ({ ...c, loading: true, error: null }));
    try {
      const items = await cartApi.getCartItems(await ensureUserId());
      setCart({ items: items.map(lineView), loading: false, error: null, loaded: true });
    } catch (err) {
      setCart((c) => ({ ...c, loading: false, loaded: true, error: err }));
    }
  }, [isAuthenticated, ensureUserId]);

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) return setWishlist(empty);
    setWishlist((w) => ({ ...w, loading: true, error: null }));
    try {
      const items = await wishlistApi.getWishlist(await ensureUserId());
      setWishlist({ items: items.map(lineView), loading: false, error: null, loaded: true });
    } catch (err) {
      setWishlist((w) => ({ ...w, loading: false, loaded: true, error: err }));
    }
  }, [isAuthenticated, ensureUserId]);

  useEffect(() => { refreshCart(); refreshWishlist(); }, [refreshCart, refreshWishlist]);

  /** Not signed in: go to login and come back here afterwards. */
  const requireLogin = useCallback(() => {
    if (isAuthenticated) return false;
    navigate('/login', { state: { from: location, notice: 'Sign in to add items to your cart or wishlist. Browsing is open to everyone.' } });
    return true;
  }, [isAuthenticated, navigate, location]);

  const withBusy = async (productId, kind, fn) => {
    setBusy((b) => ({ ...b, [productId]: kind }));
    try { return await fn(); } finally { setBusy((b) => { const n = { ...b }; delete n[productId]; return n; }); }
  };

  const addToCart = useCallback(async (productId, quantity = 1, name) => {
    if (requireLogin()) return false;
    try {
      await withBusy(productId, 'cart', async () => cartApi.addToCart(await ensureUserId(), productId, quantity));
      toast.success(`${name ? `“${name}”` : 'Item'} added to your cart`, { label: 'View cart', href: '/cart' });
      refreshCart();
      return true;
    } catch {
      return false; // the API client already showed the error
    }
  }, [requireLogin, ensureUserId, toast, refreshCart]);

  const removeFromCart = useCallback(async (line) => {
    if (!line.id) return;
    try {
      await withBusy(line.productId, 'cart', () => cartApi.removeCartItem(line.id));
      toast.success(`Removed “${line.name}”`);
    } catch { /* reported */ }
    refreshCart();
  }, [toast, refreshCart]);

  const updateQuantity = useCallback(async (line, quantity) => {
    if (!line.id) return;
    if (quantity < 1) return removeFromCart(line);
    await withBusy(line.productId, 'cart', () => cartApi.updateCartItem(line, quantity)).catch(() => {});
    refreshCart();
  }, [refreshCart, removeFromCart]);

  const inWishlist = useCallback((productId) => wishlist.items.find((i) => i.productId === productId), [wishlist.items]);

  const toggleWishlist = useCallback(async (productId, name) => {
    if (requireLogin()) return;
    const existing = inWishlist(productId);
    try {
      if (existing) {
        if (!existing.id) {
          toast.error('Removing from the wishlist needs an item id from the backend (see README).');
          return;
        }
        await withBusy(productId, 'wish', () => wishlistApi.removeWishlistItem(existing.id));
        toast.success(`Removed “${existing.name}” from your wishlist`);
      } else {
        await withBusy(productId, 'wish', async () => wishlistApi.addToWishlist(await ensureUserId(), productId, 1));
        toast.success(`${name ? `“${name}”` : 'Item'} saved to your wishlist`, { label: 'View wishlist', href: '/wishlist' });
      }
    } catch { /* reported */ }
    refreshWishlist();
  }, [requireLogin, inWishlist, ensureUserId, toast, refreshWishlist]);

  const value = useMemo(() => {
    const cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
    return {
      cart, wishlist, busy, cartCount, subtotal,
      wishlistCount: wishlist.items.length,
      refreshCart, refreshWishlist, addToCart, updateQuantity, removeFromCart, toggleWishlist, inWishlist,
    };
  }, [cart, wishlist, busy, refreshCart, refreshWishlist, addToCart, updateQuantity, removeFromCart, toggleWishlist, inWishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside <ShopProvider>');
  return ctx;
}
