"use client";

import { useMemo, useSyncExternalStore } from "react";
import { decodeQuote, quoteKey, resolveQuoteLine, validQuantity, type QuoteSelection } from "./quote";

const storageKey = "alucenter:quote:v1";
const changeEvent = "alucenter-quote-change";
const empty = "[]";
let memory: string | null = null;

function readQuote() {
  if (memory !== null) return memory;
  try {
    return window.localStorage.getItem(storageKey) ?? empty;
  } catch {
    return empty;
  }
}

function writeQuote(selections: QuoteSelection[]) {
  const serialized = JSON.stringify(selections);
  try {
    window.localStorage.setItem(storageKey, serialized);
    memory = null;
  } catch {
    memory = serialized;
  }
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) listener();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(changeEvent, listener);
  };
}

function serverSnapshot() {
  return null;
}

export function useQuote() {
  const raw = useSyncExternalStore(subscribe, readQuote, serverSnapshot);
  const lines = useMemo(() => decodeQuote(raw ?? empty), [raw]);
  return { lines, ready: raw !== null };
}

export function addToQuote(selection: QuoteSelection) {
  const line = resolveQuoteLine(selection);
  if (!line) return false;
  const selections = decodeQuote(readQuote()).map((item) => item.selection);
  const key = quoteKey(line.selection);
  const existing = selections.find((item) => quoteKey(item) === key);
  if (existing) {
    const total = existing.quantity + line.selection.quantity;
    if (!validQuantity(total)) return false;
    existing.quantity = total;
  } else {
    selections.push(line.selection);
  }
  writeQuote(selections);
  return true;
}

export function updateQuoteQuantity(key: string, quantity: number) {
  if (!validQuantity(quantity)) return;
  const selections = decodeQuote(readQuote()).map((line) => line.selection);
  const selection = selections.find((item) => quoteKey(item) === key);
  if (!selection || selection.quantity === quantity) return;
  selection.quantity = quantity;
  writeQuote(selections);
}

export function removeFromQuote(key: string) {
  writeQuote(decodeQuote(readQuote()).map((line) => line.selection).filter((item) => quoteKey(item) !== key));
}

export function clearQuote() {
  writeQuote([]);
}
