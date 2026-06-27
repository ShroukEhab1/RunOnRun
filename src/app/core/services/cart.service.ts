import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>([]);
  readonly drawerOpen = signal(false);
  readonly successModalOpen = signal(false);

  readonly cartItems = this.items.asReadonly();
  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  openDrawer(): void {
    this.drawerOpen.set(true);
  }

  closeDrawer(): void {
    this.drawerOpen.set(false);
  }

  openSuccessModal(): void {
    this.successModalOpen.set(true);
  }

  closeSuccessModal(): void {
    this.successModalOpen.set(false);
  }

  addToCart(product: Product, color: string, size: number): void {
    const existing = this.items().find(
      (item) =>
        item.productId === product.id &&
        item.color === color &&
        item.size === size
    );

    if (existing) {
      this.items.update((items) =>
        items.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${color}-${size}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color,
        size,
        quantity: 1,
      };
      this.items.update((items) => [...items, newItem]);
    }

    this.openDrawer();
  }

  updateQuantity(id: string, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(id);
      return;
    }
    this.items.update((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  removeItem(id: string): void {
    this.items.update((items) => items.filter((item) => item.id !== id));
  }

  clearCart(): void {
    this.items.set([]);
  }
}
