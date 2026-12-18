import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, PackageOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, categoryName, getProductPrice, products } from '../data/products';
import { useSEO } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { useStore } from '../store/StoreContext';
import ProductCard from '../components/ProductCard';

const colourOptions = [
  { id: 'pink', label: 'Pink', hex: '#d98ba2' },
  { id: 'blue', label: 'Blue', hex: '#5b9fc2' },
  { id: 'green', label: 'Green', hex: '#879477' },
  { id: 'red', label: 'Red', hex: '#b84b62' },
  { id: 'yellow', label: 'Yellow', hex: '#d9a441' },
  { id: 'purple', label: 'Purple', hex: '#8d6b9e' },
  { id: 'multicolour', label: 'Multicolour', hex: 'linear-gradient(135deg, #d98ba2, #d9a441, #879477)' },
];

function FilterPanel({ category, setCategory, search, setSearch, selectedColours, toggleColour, priceRange, setPriceRange, clearFilters, activeCount, idPrefix = 'desktop' }) {
  return (
    <div className="filter-panel">
      <div className="filter-panel-heading"><h2>Filter the collection</h2>{activeCount > 0 && <button onClick={clearFilters}>Clear all</button>}</div>
      <div className="filter-group">
        <label className="filter-search-label" htmlFor={`${idPrefix}-shop-search`}>Search</label>
        <div className="filter-search-input"><Search size={16} /><input id={`${idPrefix}-shop-search`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, print or colour" /></div>
      </div>
      <div className="filter-group">
        <h3>Collection</h3>
        <div className="filter-options">
          <label className="filter-radio"><input type="radio" name={`${idPrefix}-category`} checked={category === 'all'} onChange={() => setCategory('all')} /><span>All pieces</span><small>{products.length}</small></label>
          {categories.map((item) => {
            const count = item.id === 'sets' ? products.filter((product) => product.tags.includes('matching-set')).length : products.filter((product) => product.category === item.id).length;
            return <label className="filter-radio" key={item.id}><input type="radio" name={`${idPrefix}-category`} checked={category === item.id} onChange={() => setCategory(item.id)} /><span>{item.name}</span><small>{count}</small></label>;
          })}
          <label className="filter-radio"><input type="radio" name={`${idPrefix}-category`} checked={category === 'gift'} onChange={() => setCategory('gift')} /><span>Gift Collections</span><small>{products.filter((product) => product.tags.includes('gift')).length}</small></label>
        </div>
      </div>
      <div className="filter-group">
        <h3>Colour</h3>
        <div className="colour-filter-options">
          {colourOptions.map((colour) => <label key={colour.id} className="colour-filter-option"><input type="checkbox" checked={selectedColours.includes(colour.id)} onChange={() => toggleColour(colour.id)} /><span className="colour-swatch" style={{ background: colour.hex }} /><span>{colour.label}</span></label>)}
        </div>
      </div>
      <div className="filter-group">
        <h3>Price</h3>
        <div className="select-wrap filter-select"><select value={priceRange} onChange={(event) => setPriceRange(event.target.value)} aria-label="Filter by price"><option value="any">Any price</option><option value="under-25">Under £25</option><option value="25-50">£25 to £50</option><option value="over-50">Over £50</option></select><ChevronDown size={15} /></div>
        <p className="filter-help">Demo prices are placeholders. Price filters activate when confirmed prices are added.</p>
      </div>
      <button className="button button-outline button-full filter-clear-button" onClick={clearFilters}>Clear all filters</button>
    </div>
  );
}

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryString = searchParams.toString();
  const initialCategory = searchParams.get('category') || (searchParams.get('tag') === 'gift' ? 'gift' : 'all');
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedColours, setSelectedColours] = useState([]);
  const [priceRange, setPriceRange] = useState('any');
  const [sort, setSort] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const { recentlyViewed } = useStore();

  useEffect(() => {
    setCategory(searchParams.get('category') || (searchParams.get('tag') === 'gift' ? 'gift' : 'all'));
    setSearch(searchParams.get('search') || '');
  }, [queryString]);

  const pageTitle = category === 'gift' ? 'Gift Collections' : category === 'all' ? 'Shop All' : categoryName(category === 'sets' ? 'sets' : category);
  useSEO(`${pageTitle} | Gulabi Marigold`, 'Explore Gulabi Marigold\'s colourful collection of printed bags, makeup pouches, coordinated sets and decorative gifting pieces.');

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesCategory = category === 'all' || (category === 'gift' ? product.tags.includes('gift') : category === 'sets' ? product.tags.includes('matching-set') : product.category === category);
      const matchesSearch = !term || [product.name, product.description, product.colour, product.pattern, categoryName(product.category), ...product.tags].join(' ').toLowerCase().includes(term);
      const matchesColour = selectedColours.length === 0 || selectedColours.some((colour) => product.colours.includes(colour));
      const price = getProductPrice(product);
      let matchesPrice = true;
      if (priceRange !== 'any') {
        if (typeof price !== 'number') matchesPrice = false;
        else if (priceRange === 'under-25') matchesPrice = price < 25;
        else if (priceRange === '25-50') matchesPrice = price >= 25 && price <= 50;
        else if (priceRange === 'over-50') matchesPrice = price > 50;
      }
      return matchesCategory && matchesSearch && matchesColour && matchesPrice;
    });
    return [...result].sort((a, b) => {
      if (sort === 'popularity') return Number(b.featured) - Number(a.featured) || b.id.localeCompare(a.id);
      if (sort === 'latest') return b.id.localeCompare(a.id);
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'price-asc' || sort === 'price-desc') {
        const aPrice = getProductPrice(a); const bPrice = getProductPrice(b);
        if (typeof aPrice !== 'number' && typeof bPrice !== 'number') return 0;
        if (typeof aPrice !== 'number') return 1;
        if (typeof bPrice !== 'number') return -1;
        return sort === 'price-asc' ? aPrice - bPrice : bPrice - aPrice;
      }
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, search, selectedColours, priceRange, sort]);

  useEffect(() => {
    trackEvent('view_item_list', { item_list_name: pageTitle, item_ids: filteredProducts.map((product) => product.id) });
  }, [category, search, selectedColours, priceRange, sort]);

  const toggleColour = (colour) => setSelectedColours((current) => current.includes(colour) ? current.filter((item) => item !== colour) : [...current, colour]);
  const activeCount = (category !== 'all' ? 1 : 0) + (search ? 1 : 0) + selectedColours.length + (priceRange !== 'any' ? 1 : 0);
  const clearFilters = () => {
    setCategory('all'); setSearch(''); setSelectedColours([]); setPriceRange('any'); setSort('featured'); setSearchParams({});
  };
  const filterProps = { category, setCategory, search, setSearch, selectedColours, toggleColour, priceRange, setPriceRange, clearFilters, activeCount };
  const recentProducts = recentlyViewed.map((id) => products.find((product) => product.id === id)).filter(Boolean).slice(0, 4);

  return (
    <div className="shop-page">
      <div className="container breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Shop</span>{category !== 'all' && <><span>/</span><span>{pageTitle}</span></>}</div>
      <section className="shop-intro container">
        <div><span className="eyebrow">The Gulabi Marigold collection</span><h1>{pageTitle}</h1><p>Explore our collection of colourful accessories, beautiful pouches and thoughtful gifting pieces.</p></div>
        <div className="shop-intro-note"><span>✳</span><p>Colour, pattern and a little personality<br />for every kind of gift.</p></div>
      </section>
      <div className="container shop-toolbar">
        <div className="shop-result-count"><strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'piece' : 'pieces'} to explore</div>
        <div className="shop-toolbar-actions">
          <button className="button button-outline mobile-filter-button" onClick={() => setFilterOpen(true)}><SlidersHorizontal size={17} />Filters {activeCount > 0 && <span>{activeCount}</span>}</button>
          <div className="select-wrap sort-select"><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">Sort by featured</option><option value="popularity">Sort by popularity (demo order)</option><option value="latest">Sort by latest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A–Z</option></select><ChevronDown size={15} /></div>
        </div>
      </div>
      <div className="container shop-layout">
        <aside className="filters-sidebar"><FilterPanel {...filterProps} idPrefix="desktop" /></aside>
        <div className="shop-results">
          {activeCount > 0 && <div className="active-filter-row"><span>Showing a curated selection</span><button onClick={clearFilters}>Clear filters <X size={14} /></button></div>}
          {filteredProducts.length ? <div className="product-grid shop-product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : (
            <div className="no-products-state"><span><PackageOpen size={30} /></span><h2>No pieces found just yet.</h2><p>Try another colour or collection. Price filters will work when confirmed prices are added.</p><button className="button button-primary" onClick={clearFilters}>Clear all filters <ArrowRight size={16} /></button></div>
          )}
        </div>
      </div>
      {recentProducts.length > 0 && <section className="section container recently-viewed"><div className="section-heading split-heading"><div><span className="eyebrow">Pick up where you left off</span><h2>Recently Viewed</h2></div><p>A few pieces you took a closer look at.</p></div><div className="product-grid home-product-grid">{recentProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>}
      {filterOpen && <div className="drawer-overlay filter-drawer-overlay" onClick={() => setFilterOpen(false)}><aside className="filter-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><span className="eyebrow">Find your piece</span><h2>Filters</h2></div><button className="icon-button" onClick={() => setFilterOpen(false)} aria-label="Close filters"><X size={22} /></button></div><div className="filter-drawer-body"><FilterPanel {...filterProps} idPrefix="mobile" /></div><div className="filter-drawer-footer"><button className="button button-primary button-full" onClick={() => setFilterOpen(false)}>Show {filteredProducts.length} pieces <ArrowRight size={16} /></button></div></aside></div>}
    </div>
  );
}
