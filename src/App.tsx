import React, { useState, ReactNode } from "react";

interface Product {
  id: number;
  name: string;
  price: number | string;
  imageUrl: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
  children?: ReactNode;
}

function parsePrice(value: number | string): number {
  if (typeof value === "number") return Math.round(value);
  const digitsOnly = value.toString().replace(/[^0-9]/g, "");
  const parsed = digitsOnly === "" ? 0 : parseInt(digitsOnly, 10);
  return isNaN(parsed) ? 0 : parsed;
}

function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(amount);
}

function ProductCard({ product, children }: ProductCardProps) {
  const priceNum = parsePrice(product.price);
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        padding: 12,
        borderRadius: 8,
        width: "100%",
        boxSizing: "border-box",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{ width: "100%", paddingBottom: "80%", position: "relative" }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: 6,
          }}
        />
      </div>

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "8px 0 4px", fontSize: 16, color: "#4b5563" }}>
          {product.name}
        </h3>
        <p style={{ marginTop: 10, fontWeight: 700 }}>
          Rp {formatIDR(priceNum)}
        </p>
        <p style={{ marginTop: 10, fontSize: 13, color: "#4b5563" }}>
          {product.description}
        </p>
      </div>

      <div style={{ marginTop: "auto" }}>{children}</div>
    </div>
  );
}

interface CartProps {
  items: Product[];
  removeItem: (index: number) => void;
  clearCart: () => void;
}

function Cart({ items, removeItem, clearCart }: CartProps) {
  const total = items.reduce((sum, it) => sum + parsePrice(it.price), 0);

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Keranjang ({items.length})</h2>

      {items.length === 0 ? (
        <p style={{ color: "#6b7280" }}>Belum ada produk di keranjang.</p>
      ) : (
        <>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gap: 8,
            }}
          >
            {items.map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  padding: 8,
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  background: "#fff",
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{
                    width: 64,
                    height: 64,
                    objectFit: "cover",
                    borderRadius: 6,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{item.name}</div>
                  <div style={{ color: "#6b7280", fontSize: 13 }}>
                    Rp {formatIDR(parsePrice(item.price))}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(idx)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid #ef4444",
                    background: "#fff",
                    color: "#ef4444",
                    cursor: "pointer",
                  }}
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>

          <div
            style={{
              marginTop: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ color: "#6b7280" }}>Total</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>
                Rp {formatIDR(total)}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={clearCart}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "1px solid #9ca3af",
                  background: "#fff",
                  cursor: "pointer",
                }}
              >
                Kosongkan Keranjang
              </button>
              <button
                onClick={() => alert("Fitur checkout belum tersedia guys😂🙏🏻")}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "none",
                  background: "#10b981",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const productData: Product[] = [
    {
      id: 1,
      name: "New Balance 530 - Iconic Comfort",
      price: "1.699.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSTYNEWA-NEWMR530AA-Brown.jpg",
      description:
        "Sneakers klasik New Balance 530 dengan bantalan nyaman cocok dipakai seharian untuk kampus dan jalan.",
    },
    {
      id: 2,
      name: "New Balance MR530 Men's Sneakers Shoes - White with Natural Indigo",
      price: "1.699.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEW0-NEWMR530SGD-White.jpg",
      description: "Model versi modern dengan siluet ramping dan warna netral.",
    },
    {
      id: 3,
      name: "New Balance Rebel v5 - White/Red",
      price: "2.499.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/e8af46e41ac3b8200634ac4f1bc5de76/n/e/newmfcxlv5-1_1.jpg",
      description:
        "Sepatu lari ringan dengan midsole responsif, cocok untuk jogging deng fitness.",
    },
    {
      id: 4,
      name: "New Balance 710 - Unisex Walking",
      price: "1.000.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/8/0888-NEWUA710AG101807H-1.jpg",
      description:
        "Desain walking shoe yang nyaman, cocok untuk aktivitas harian.",
    },
    {
      id: 5,
      name: "New Balance Fresh Foam X Hierro v9 Men's Running Shoes - Dark",
      price: "2.799.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/e8af46e41ac3b8200634ac4f1bc5de76/0/8/0888-NEWMTHIERE900G10H-1.jpg",
      description:
        "Sepatu lari pria, nyaman dan stabil, desain Dark elegan, cocok untuk berbagai medan.",
    },
    {
      id: 6,
      name: "New Balance 530 - Grey",
      price: "1.699.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWMR530CK-Grey.jpg",
      description:
        "Sepatu sporty klasik, nyaman dipakai sehari-hari, warna abu-abu netral, cocok untuk gaya kasual.",
    },
    {
      id: 7,
      name: "New Balance Made In USA 990v6 Men's Sneakers- Grey With Grey",
      price: "4.599.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWM990GL6-Grey.jpg",
      description:
        "Sepatu sporty klasik pria, nyaman dipakai sehari-hari, warna abu-abu netral dan stylish.",
    },
    {
      id: 8,
      name: "New Balance 2002 Men's Sneakers Shoes - Grey",
      price: "2.599.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/8/0888-NEWML2002RA00015H-1.jpg",
      description:
        "Warna abu netral dengan desain breathable untuk kenyamanan maksimal.",
    },
    {
      id: 9,
      name: "NEW BALANCE 550 men's sneakers - white",
      price: "1.199.000",
      imageUrl:
        "https://www.footlocker.id/media/catalog/product/cache/f57d6f7ebc711fc328170f0ddc174b08/0/1/01-NEW-BALANCE-FFSSBNEWA-NEWBB550PB1-White.jpg",
      description:
        "Sepatu klasik dengan desain putih elegan. Mudah dipadukan dengan berbagai outfit, membuat tampilanmu selalu bersih, fresh, dan modern.",
    },
    {
      id: 10,
      name: "Fresh Foam Pria New Balance",
      price: "1.699.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/e8af46e41ac3b8200634ac4f1bc5de76/0/8/0888-NEWM880K1500510H-1.jpg",
      description:
        "Sepatu hitam elegan dengan teknologi Fresh Foam. Ringan, breathable, dan nyaman untuk dipakai sehari-hari maupun berolahraga",
    },
    {
      id: 11,
      name: "New Balance 550 Shoes Wmn - beige (reflection new spruce)",
      price: "599.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/8/0888-NEWSIFCRSA1005010-1.jpg",
      description:
        "Sepatu wanita klasik, nyaman, stylish, beige dengan aksen Reflection New Spruce, cocok sehari-hari.",
    },
    {
      id: 12,
      name: "New Balance 327 Boys Sneakers - Silver Birch with",
      price: "599.000",
      imageUrl:
        "https://www.newbalance.co.id/media/catalog/product/cache/b444f50a64a092a2138a5e1cbd49879a/0/1/01-NEW-BALANCE-FFSSBNEW0-NEWPH327FE-Grey.jpg",
      description:
        "Sepatu anak laki-laki ringan, nyaman, trendi, warna Silver Birch, ideal untuk bermain kasual.",
    },
  ];

  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => setCart((prev) => [...prev, product]);
  const removeItem = (index: number) =>
    setCart((prev) => prev.filter((_, i) => i !== index));
  const clearCart = () => setCart([]);

  const cartCount = cart.length;
  const cartTotal = cart.reduce((s, it) => s + parsePrice(it.price), 0);

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        minHeight: "100vh",
        background: "#f3f4f6",
      }}
    >
      <header
        style={{
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          background: "#fff",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLToCIKqU69TtK_A7bnkJRR-8U8x7NqEyiNg&s"
            alt="New Balance Logo"
            style={{ width: 60, height: 35 }}
          />
          <h1 style={{ margin: 0 }}>New Balance</h1>
        </div>

        <button
          onClick={() => setShowCart((s) => !s)}
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            padding: "8px 10px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          🛒 {cartCount} | Rp {formatIDR(cartTotal)}
        </button>
      </header>

      <main style={{ padding: 0, width: "100vw" }}>
        {!showCart ? (
          <>
            <section style={{ marginBottom: 12 }}>
              <h2 style={{ margin: "8px 0 12px" }}>Produk</h2>
              <div style={{ color: "#6b7280", marginBottom: 10 }}>
                Tampil stylish, tetap nyaman, hanya dengan New Balance.
              </div>
            </section>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 16,
                maxHeight: "70vh",
                overflowY: "auto",
              }}
            >
              {productData.map((product) => (
                <ProductCard key={product.id} product={product}>
                  <button
                    onClick={() => addToCart(product)}
                    style={{
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: "none",
                      background: "#d91414ff",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Tambah ke Keranjang
                  </button>
                </ProductCard>
              ))}
            </div>
          </>
        ) : (
          <Cart items={cart} removeItem={removeItem} clearCart={clearCart} />
        )}
      </main>

      <footer style={{ padding: 12, textAlign: "center", color: "#6b7280" }}>
        HARUS BELI NEH☺️
      </footer>
    </div>
  );
}
