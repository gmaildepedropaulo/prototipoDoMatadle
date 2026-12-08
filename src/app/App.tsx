import React, { useState } from "react";
import { Search, Leaf, SendHorizonal } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type AttrState = "correct" | "partial" | "incorrect";

interface Attr {
  value: string;
  state: AttrState;
}

interface AnimalGuess {
  name: string;
  scientific: string;
  imageUrl: string;
  attrs: Attr[];
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ATTR_HEADERS = [
  "Classe",
  "Dieta",
  "Bioma",
  "Locomoção",
  "Período",
  "Porte",
  "Conservação",
];

const STATE = {
  correct: {
    bg: "#2E7D32",
    text: "#FFFFFF",
    icon: "✓",
    indicatorColor: "#2E7D32",
    chipBorder: "rgba(46,125,50,0.25)",
  },
  partial: {
    bg: "#F59E0B",
    text: "#1B1B1B",
    icon: "≈",
    indicatorColor: "#1B1B1B",
    chipBorder: "rgba(245,158,11,0.35)",
  },
  incorrect: {
    bg: "#C62828",
    text: "#FFFFFF",
    icon: "×",
    indicatorColor: "#C62828",
    chipBorder: "rgba(198,40,40,0.25)",
  },
} as const;

// ─── Animal data ──────────────────────────────────────────────────────────────

const jacare: AnimalGuess = {
  name: "Jacaré-açu",
  scientific: "Melanosuchus niger",
  imageUrl:
    "https://images.unsplash.com/photo-1635151626623-edcf176faf68?w=160&h=160&fit=crop&auto=format",
  attrs: [
    { value: "Réptil", state: "incorrect" },
    { value: "Carnívora", state: "incorrect" },
    { value: "Amazônia", state: "incorrect" },
    { value: "Semiaquática", state: "incorrect" },
    { value: "Noturno", state: "incorrect" },
    { value: "Grande", state: "incorrect" },
    { value: "LC", state: "incorrect" },
  ],
};

const macaco: AnimalGuess = {
  name: "Macaco-prego-amarelo",
  scientific: "Sapajus libidinosus",
  imageUrl:
    "https://images.unsplash.com/photo-1604980524142-952d3e4231d8?w=160&h=160&fit=crop&auto=format",
  attrs: [
    { value: "Mamífero", state: "correct" },
    { value: "Onívora", state: "correct" },
    { value: "Cerrado", state: "incorrect" },
    { value: "Arb. + Terr.", state: "partial" },
    { value: "Diurno", state: "correct" },
    { value: "Médio", state: "partial" },
    { value: "VU", state: "incorrect" },
  ],
};

const micoLeao: AnimalGuess = {
  name: "Mico-leão-dourado",
  scientific: "Leontopithecus rosalia",
  imageUrl:
    "https://images.unsplash.com/photo-1763688006903-9a75c5f26463?w=160&h=160&fit=crop&auto=format",
  attrs: [
    { value: "Mamífero", state: "correct" },
    { value: "Onívora", state: "correct" },
    { value: "Mata Atlântica", state: "correct" },
    { value: "Arbórea", state: "correct" },
    { value: "Diurno", state: "correct" },
    { value: "Pequeno", state: "correct" },
    { value: "EN", state: "correct" },
  ],
};

// ─── UI Components ────────────────────────────────────────────────────────────

function GameLogo() {
  return (
    <div className="flex flex-col items-center pt-7 pb-4">
      <div className="flex items-center gap-2 mb-1">
        <Leaf size={20} style={{ color: "#2E7D32" }} />
        <span
          className="text-2xl font-bold tracking-tight"
          style={{ color: "#1b1b1b" }}
        >
          Matadle
        </span>
      </div>
      <p className="text-xs" style={{ color: "rgba(27,27,27,0.45)" }}>
        Adivinhe qual é o animal de hoje!
      </p>
    </div>
  );
}

function SearchInput({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="flex gap-2">
      <div
        className="flex items-center gap-2 flex-1 rounded-xl px-3 py-2.5 border text-sm"
        style={{
          background: disabled ? "#F5F5F5" : "#FFFFFF",
          borderColor: "#F5F5F5",
          boxShadow: disabled ? "none" : "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <Search size={14} style={{ color: disabled ? "rgba(27,27,27,0.30)" : "rgba(27,27,27,0.40)", flexShrink: 0 }} />
        <span
          className="text-sm"
          style={{ color: disabled ? "rgba(27,27,27,0.30)" : "rgba(27,27,27,0.40)" }}
        >
          {disabled ? "Partida concluída — volte amanhã 🌿" : "Digite o nome de um animal..."}
        </span>
      </div>
      <button
        disabled={disabled}
        className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-opacity"
        style={{
          background: disabled ? "#F5F5F5" : "#2E7D32",
          color: disabled ? "rgba(27,27,27,0.40)" : "#FFFFFF",
          cursor: disabled ? "default" : "pointer",
          border: "none",
          whiteSpace: "nowrap",
        }}
      >
        <SendHorizonal size={14} />
        Palpitar
      </button>
    </div>
  );
}

function AttrCell({ attr }: { attr: Attr }) {
  const s = STATE[attr.state];
  return (
    <div className="flex flex-col flex-1" style={{ minWidth: 0 }}>
      {/* Indicator chip */}
      <div
        className="w-full flex items-center justify-center font-bold rounded-t-lg"
        style={{
          height: 22,
          background: "#fff",
          border: `1.5px solid ${s.chipBorder}`,
          borderBottom: "none",
          fontSize: 11,
          color: s.indicatorColor,
        }}
      >
        {s.icon}
      </div>
      {/* Value card */}
      <div
        className="w-full flex items-center justify-center rounded-b-lg text-center"
        style={{
          minHeight: 42,
          background: s.bg,
          color: s.text,
          fontSize: 8.5,
          fontWeight: 600,
          lineHeight: 1.25,
          padding: "4px 3px",
          wordBreak: "break-word",
        }}
      >
        {attr.value}
      </div>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="flex items-end gap-2 mb-1.5">
      {/* Animal column spacer */}
      <div style={{ width: 112, flexShrink: 0 }} />
      {/* Attr headers */}
      <div className="flex gap-1.5 flex-1">
        {ATTR_HEADERS.map((h) => (
          <div
            key={h}
            className="flex-1 text-center font-semibold truncate"
            style={{ fontSize: 8.5, color: "rgba(27,27,27,0.45)", letterSpacing: "0.03em" }}
          >
            {h}
          </div>
        ))}
      </div>
    </div>
  );
}

function GuessRow({ guess }: { guess: AnimalGuess }) {
  return (
    <div className="flex items-stretch gap-2">
      {/* Animal column */}
      <div
        className="flex flex-col items-center justify-center rounded-xl flex-shrink-0 overflow-hidden"
        style={{
          width: 112,
          background: "#F1F8F1",
          border: "1px solid #F1F8F1",
          padding: "8px 6px",
          gap: 4,
        }}
      >
        <div
          className="rounded-lg overflow-hidden flex-shrink-0"
          style={{
            width: 56,
            height: 56,
            boxShadow: "0 1px 4px rgba(0,0,0,0.10)",
          }}
        >
          <img
            src={guess.imageUrl}
            alt={guess.name}
            className="w-full h-full object-cover"
          />
        </div>
        <p
          className="text-center font-semibold leading-tight"
          style={{ fontSize: 8, color: "#1B1B1B" }}
        >
          {guess.name}
        </p>
        <p
          className="text-center italic"
          style={{ fontSize: 7, color: "rgba(27,27,27,0.50)", lineHeight: 1.2 }}
        >
          {guess.scientific}
        </p>
      </div>

      {/* Attribute cells */}
      <div className="flex gap-1.5 flex-1">
        {guess.attrs.map((attr, i) => (
          <AttrCell key={i} attr={attr} />
        ))}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <div
      className="flex items-center justify-center gap-4 rounded-xl px-4 py-2 mt-3"
      style={{ background: "#F1F8F1", border: "1px solid #F5F5F5" }}
    >
      {(["correct", "partial", "incorrect"] as AttrState[]).map((s) => (
        <div key={s} className="flex items-center gap-1.5">
          <span
            className="flex items-center justify-center rounded-md font-bold"
            style={{
              width: 18,
              height: 18,
              background: STATE[s].bg,
              color: STATE[s].text,
              fontSize: 10,
            }}
          >
            {STATE[s].icon}
          </span>
          <span style={{ fontSize: 9, color: "rgba(27,27,27,0.55)", fontWeight: 500 }}>
            {s === "correct" ? "Correto" : s === "partial" ? "Parcialmente correto" : "Incorreto"}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Screen states ────────────────────────────────────────────────────────────

function Screen1() {
  return (
    <>
      <GameLogo />
      <SearchInput />
      <div className="flex flex-col items-center gap-3 py-16">
        <div
          className="flex items-center justify-center rounded-full"
          style={{ width: 52, height: 52, background: "#f1f8f1" }}
        >
          <Leaf size={22} style={{ color: "#2E7D32", opacity: 0.6 }} />
        </div>
        <p className="text-sm text-center leading-relaxed" style={{ color: "rgba(27,27,27,0.40)" }}>
          Nenhuma tentativa ainda.
          <br />
          Adivinhe o animal secreto de hoje!
        </p>
      </div>
    </>
  );
}

function Screen2() {
  return (
    <>
      <GameLogo />
      <SearchInput />
      <div className="mt-5">
        <TableHeader />
        <div className="flex flex-col gap-2">
          <GuessRow guess={jacare} />
        </div>
        <Legend />
      </div>
    </>
  );
}

function Screen3() {
  return (
    <>
      <GameLogo />
      <SearchInput />
      <div className="mt-5">
        <TableHeader />
        <div className="flex flex-col gap-2">
          <GuessRow guess={macaco} />
          <GuessRow guess={jacare} />
        </div>
        <Legend />
      </div>
    </>
  );
}

function Screen4() {
  return (
    <>
      <GameLogo />
      <SearchInput disabled />

      {/* Victory banner */}
      <div
        className="mt-4 rounded-2xl px-4 py-3"
        style={{ background: "#2E7D32" }}
      >
        <p
          className="text-center font-semibold text-white"
          style={{ fontSize: 13 }}
        >
          🎉 Parabéns! Você descobriu o animal de hoje em 3 tentativas!
        </p>
      </div>

      {/* Revealed animal highlight */}
      <div
        className="mt-3 flex items-center gap-4 rounded-2xl px-4 py-3"
        style={{ background: "#F1F8F1", border: "1.5px solid rgba(46,125,50,0.22)" }}
      >
        <div
          className="rounded-xl overflow-hidden flex-shrink-0"
          style={{
            width: 72,
            height: 72,
            boxShadow: "0 2px 8px rgba(46,125,50,0.18)",
          }}
        >
          <img
            src={micoLeao.imageUrl}
            alt={micoLeao.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="font-bold" style={{ color: "#1B1B1B", fontSize: 15 }}>
            {micoLeao.name}
          </p>
          <p className="italic mt-0.5" style={{ color: "rgba(27,27,27,0.50)", fontSize: 11 }}>
            {micoLeao.scientific}
          </p>
          <span
            className="inline-flex items-center gap-1 mt-1.5 rounded-full px-2 py-0.5 font-semibold"
            style={{ background: "#2E7D32", color: "#fff", fontSize: 9 }}
          >
            ✓ Animal do dia
          </span>
        </div>
      </div>

      {/* Guess history */}
      <div className="mt-4">
        <p style={{ fontSize: 9, color: "rgba(27,27,27,0.45)", fontWeight: 600, letterSpacing: "0.06em", marginBottom: 6, textTransform: "uppercase" }}>
          Histórico de tentativas
        </p>
        <TableHeader />
        <div className="flex flex-col gap-2">
          <GuessRow guess={micoLeao} />
          <GuessRow guess={macaco} />
          <GuessRow guess={jacare} />
        </div>
        <Legend />
      </div>
    </>
  );
}

// ─── Screen switcher & shell ──────────────────────────────────────────────────

const SCREENS = [
  { num: "1", label: "Estado Inicial" },
  { num: "2", label: "1 Chute Incorreto" },
  { num: "3", label: "2 Chutes" },
  { num: "4", label: "Animal Descoberto" },
] as const;

const SCREEN_CONTENT = [Screen1, Screen2, Screen3, Screen4];

export default function App() {
  const [active, setActive] = useState(0);
  const ActiveScreen = SCREEN_CONTENT[active];

  return (
    <div
      className="min-h-screen flex flex-col items-center py-10 px-4"
      style={{ background: "#f0f4f0", fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* Tab switcher */}
      <div
        className="flex items-center gap-1 p-1 rounded-2xl mb-8"
        style={{
          background: "#e4ede4",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.07)",
        }}
      >
        {SCREENS.map((s, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-all duration-150"
            style={{
              background: active === i ? "#fff" : "transparent",
              color: active === i ? "#2E7D32" : "#757575",
              fontWeight: active === i ? 600 : 400,
              boxShadow:
                active === i
                  ? "0 1px 4px rgba(0,0,0,0.08), 0 0 0 1px rgba(46,125,50,0.10)"
                  : "none",
              border: "none",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <span
              className="flex items-center justify-center rounded-full text-[10px] font-bold flex-shrink-0 transition-colors duration-150"
              style={{
                width: 18,
                height: 18,
                background: active === i ? "#2E7D32" : "#bfcebf",
                color: "#fff",
              }}
            >
              {s.num}
            </span>
            {s.label}
          </button>
        ))}
      </div>

      {/* Browser chrome + game */}
      <div
        className="w-full bg-white rounded-3xl overflow-hidden"
        style={{
          maxWidth: 700,
          border: "1px solid #e8f5e9",
          boxShadow:
            "0 4px 16px rgba(0,0,0,0.04), 0 16px 48px rgba(46,125,50,0.07)",
        }}
      >
        {/* Browser bar */}
        <div
          className="flex items-center gap-2 px-4 py-3 border-b"
          style={{ background: "#f8faf8", borderColor: "#e8f5e9" }}
        >
          <span className="rounded-full flex-shrink-0" style={{ width: 10, height: 10, background: "#ff5f57", display: "block" }} />
          <span className="rounded-full flex-shrink-0" style={{ width: 10, height: 10, background: "#febc2e", display: "block" }} />
          <span className="rounded-full flex-shrink-0" style={{ width: 10, height: 10, background: "#28c840", display: "block" }} />
          <div
            className="flex-1 ml-2 rounded-lg px-3 flex items-center"
            style={{ background: "#fff", border: "1px solid #e5e7eb", height: 22 }}
          >
            <span className="text-[10px]" style={{ color: "#9ca3af" }}>
              matadle.com.br
            </span>
          </div>
        </div>

        {/* Game content */}
        <div className="px-7 pb-7">
          <ActiveScreen />
        </div>
      </div>

      <p
        className="mt-8 text-[10px] uppercase tracking-widest"
        style={{ color: "#c4cfc4" }}
      >
        Matadle · Animais do Brasil · Jogo diário
      </p>
    </div>
  );
}
