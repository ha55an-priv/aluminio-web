"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  COLORS, productHref, productVariants, thicknessLabel,
  type CatalogProduct, type ColorKey,
} from "../lib/catalog";
import { getProductMedia } from "../lib/catalog-media";
import CatalogMedia from "./CatalogMedia";
import SiteIcon from "./SiteIcon";
import styles from "./Catalog.module.css";

type Category = { slug: string; title: string };

function searchable(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

type Props = { products: CatalogProduct[]; categories?: Category[]; navigation: ReactNode };

export default function CatalogBrowser({ products, categories, navigation }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [color, setColor] = useState("");
  const [thickness, setThickness] = useState("");
  const categoryProducts = category ? products.filter((product) => product.categorySlug === category) : products;
  const variants = categoryProducts.flatMap((product) => [...productVariants(product)]);
  const colors = Object.keys(COLORS).filter((key): key is ColorKey => variants.some((variant) => variant.color === key));
  const thicknesses = [...new Set(variants.flatMap((variant) => variant.thicknessMm ? [variant.thicknessMm] : []))];
  const terms = searchable(query).trim().split(/\s+/).filter(Boolean);
  const filtered = categoryProducts.filter((product) => {
    const text = searchable(`${product.name} ${product.id} ${product.id.replaceAll("-", "")} ${product.categoryTitle}`);
    return terms.every((term) => text.includes(term)) &&
      productVariants(product).some((variant) =>
        (!color || variant.color === color) && (!thickness || variant.thicknessMm === thickness),
      );
  });

  function reset() {
    setQuery("");
    setCategory("");
    setColor("");
    setThickness("");
  }

  return (
    <section className={styles.browser} aria-labelledby="result-title">
      <div className={styles.filters} role="search" aria-label="Buscar y filtrar productos">
        <div className={styles.searchField}>
          <label htmlFor="catalog-search">Buscar producto</label>
          <input id="catalog-search" type="search" placeholder="Nombre o código" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        {categories && (
          <div>
            <label htmlFor="catalog-category">Categoría</label>
            <select id="catalog-category" value={category} onChange={(event) => {
              setCategory(event.target.value);
              setColor("");
              setThickness("");
            }}>
              <option value="">Todas las categorías</option>
              {categories.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
            </select>
          </div>
        )}
        {colors.length > 0 && (
          <div>
            <label htmlFor="catalog-finish">Acabado registrado</label>
            <select id="catalog-finish" value={color} onChange={(event) => setColor(event.target.value)}>
              <option value="">Todos los acabados</option>
              {colors.map((key) => <option key={key} value={key}>{COLORS[key]}</option>)}
            </select>
          </div>
        )}
        {thicknesses.length > 0 && (
          <div>
            <label htmlFor="catalog-thickness">Espesor</label>
            <select id="catalog-thickness" value={thickness} onChange={(event) => setThickness(event.target.value)}>
              <option value="">Todos los espesores</option>
              {thicknesses.map((value) => <option key={value} value={value}>{thicknessLabel(value)}</option>)}
            </select>
          </div>
        )}
      </div>

      {navigation}

      <div className={styles.resultsHeader}>
        <div>
          <h2 id="result-title">Referencias</h2>
          <p role="status">{filtered.length} {filtered.length === 1 ? "producto" : "productos"}</p>
        </div>
        {(query || category || color || thickness) &&
          <button type="button" className={styles.textButton} onClick={reset}>Limpiar filtros</button>}
      </div>

      {filtered.length ? (
        <ul className={styles.products}>
          {filtered.map((product) => {
            const { photos } = getProductMedia(product);
            const finishes = new Set(productVariants(product).flatMap(({ color }) => color ? [color] : []));
            return (
              <li key={`${product.categorySlug}/${product.id}`}>
                <Link className={styles.productCard} href={productHref(product)}>
                  <CatalogMedia image={photos[0]} sizes="(max-width: 38rem) 100vw, (max-width: 62rem) 50vw, 33vw" />
                  <div className={styles.productCardCopy}>
                    <p className={styles.cardMeta}>{product.categoryTitle} <span>{product.id}</span></p>
                    <h3>{product.name}</h3>
                    {finishes.size > 0 && <p className={styles.muted}>{finishes.size} {finishes.size === 1 ? "acabado registrado" : "acabados registrados"}</p>}
                    <p className={styles.cardAction}>Ver ficha <SiteIcon name="diagonal" /></p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.empty}>
          <h3>No encontramos coincidencias</h3>
          <p>Prueba con otro nombre o código, o cambia los filtros.</p>
          <button type="button" className="button button-outline" onClick={reset}>Ver todas las referencias</button>
        </div>
      )}
    </section>
  );
}
