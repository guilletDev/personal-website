"use client";

import { AnimatedNumber, DotGraph } from "./viz";

function WindowBar({ url, badge }: { url: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800/80">
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
        <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
        <span className="text-zinc-500 ml-2 text-[11px]">{url}</span>
      </div>
      {badge && (
        <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          {badge}
        </span>
      )}
    </div>
  );
}

export function XoraPedidosMockup() {
  const orders = [
    {
      id: "#1082",
      title: "Promo 2x Hamburguesa Smash + Papas",
      meta: "Mesa 4 · Delivery WhatsApp",
      status: "En cocina",
      statusClass: "bg-amber-500/10 text-amber-400",
    },
    {
      id: "#1081",
      title: "Pizza Napolitana x2 + Bebidas",
      meta: "Retiro en local",
      status: "Entregado",
      statusClass: "bg-primary/10 text-primary",
    },
    {
      id: "#1080",
      title: "Combo Especial Almuerzo Ejecutivo",
      meta: "Pago Mercado Pago confirmado",
      status: "Completado",
      statusClass: "bg-primary/10 text-primary",
    },
  ];

  return (
    <div className="w-full bg-[#0d0d12] rounded-2xl border border-border p-4 sm:p-6 shadow-2xl font-mono text-xs">
      <WindowBar url="app.xora.com.ar/pedidos" badge="EN VIVO" />

      {/* Live stats con visuales heredados del template */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
          <div className="text-[10px] text-zinc-500 mb-1">Pedidos hoy</div>
          <div className="text-xl font-bold text-white">
            <AnimatedNumber end={1284} />
          </div>
        </div>
        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
          <div className="text-[10px] text-zinc-500 mb-1">Flujo en tiempo real</div>
          <DotGraph color="green" height={28} freq1={0.35} freq2={0.12} freqT={0.7} speed={0.025} baseline={0.3} amplitude={0.5} />
        </div>
      </div>

      <div className="space-y-2.5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-primary font-bold">{order.id}</span>
              <div className="min-w-0">
                <div className="text-white text-xs font-sans font-medium truncate">{order.title}</div>
                <div className="text-[11px] text-zinc-500">{order.meta}</div>
              </div>
            </div>
            <span className={`px-2 py-1 rounded text-[10px] shrink-0 ${order.statusClass}`}>
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CostoReposteroMockup() {
  const ingredients = [
    { name: "Harina 0000 + Manteca (450g)", cost: "$ 2.450", width: "25%" },
    { name: "Dulce de leche repostero (900g)", cost: "$ 4.900", width: "48%" },
    { name: "Merengue italiano + Energía eléctrica", cost: "$ 1.800", width: "18%" },
  ];

  return (
    <div className="w-full bg-[#0d0d12] rounded-2xl border border-border p-4 sm:p-6 shadow-2xl font-mono text-xs">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
        <span className="text-white font-bold font-sans">Simulador: Torta Rogel (12 porciones)</span>
        <span className="text-primary font-bold">Margen: +65%</span>
      </div>
      <div className="space-y-3">
        {ingredients.map((ing) => (
          <div key={ing.name}>
            <div className="flex justify-between text-zinc-400 text-[11px] mb-1">
              <span>{ing.name}</span>
              <span className="text-white font-medium">{ing.cost}</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: ing.width }} />
            </div>
          </div>
        ))}
        <div className="pt-3 border-t border-zinc-800 flex justify-between items-center text-xs">
          <span className="text-zinc-400">Costo total unitario:</span>
          <span className="text-primary font-bold text-sm">$ 9.150 ARS</span>
        </div>
      </div>
    </div>
  );
}

export function MaryMasaMockup() {
  const products = [
    { icon: "🥐", name: "Medialunas de Manteca", price: "$ 1.200" },
    { icon: "🥖", name: "Pan Masamadre 1kg", price: "$ 3.800" },
    { icon: "🍞", name: "Facturas Varias x6", price: "$ 900" },
    { icon: "🎂", name: "Torta Rogel", price: "$ 4.500" },
  ];

  return (
    <div className="w-full bg-[#0d0d12] rounded-2xl border border-border p-4 sm:p-5 shadow-2xl font-mono">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800 text-xs">
        <span className="text-zinc-400">maryalamasa.com.ar</span>
        <span className="text-primary">100/100 Lighthouse</span>
      </div>
      <div className="grid grid-cols-2 gap-3 font-sans">
        {products.map((product) => (
          <div key={product.name} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
            <div className="text-2xl mb-1">{product.icon}</div>
            <div className="text-white text-xs font-bold leading-snug">{product.name}</div>
            <div className="text-[11px] text-primary font-mono mt-1">{product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}