import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AppraisalModal } from './components/AppraisalModal';
import { ConceptBar } from './components/ConceptBar';
import { FeaturedProperties } from './components/FeaturedProperties';
import { Footer } from './components/Footer';
import { Hero, type SearchFilters } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Newsletter } from './components/Newsletter';
import { OurTeam } from './components/OurTeam';
import { PropertyModal } from './components/PropertyModal';
import { Reviews } from './components/Reviews';
import { Welcome } from './components/Welcome';
import {
  FEATURED_PROPERTIES,
  type HeroTab,
  type PropertyItem,
} from './data/keysRealtyData';

const INITIAL_FILTERS: SearchFilters = {
  tab: 'SALES',
  listingType: 'BUY',
  query: '',
  minPrice: 'MIN PRICE',
  maxPrice: 'MAX PRICE',
  beds: 'BED',
  baths: 'BATH',
  cars: 'CAR',
};

function parseMinNumber(label: string): number {
  const digits = label.replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

export function App() {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);
  const [appraisalMode, setAppraisalMode] = useState<'sale' | 'rental' | 'contact' | null>(null);

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.minPrice !== 'MIN PRICE' ||
    filters.maxPrice !== 'MAX PRICE' ||
    filters.beds !== 'BED' ||
    filters.baths !== 'BATH' ||
    filters.cars !== 'CAR';

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const minP = filters.minPrice !== 'MIN PRICE' ? parseMinNumber(filters.minPrice) : 0;
    const maxP =
      filters.maxPrice !== 'MAX PRICE' && !filters.maxPrice.includes('+')
        ? parseMinNumber(filters.maxPrice)
        : Infinity;
    const minBeds = filters.beds !== 'BED' ? parseMinNumber(filters.beds) : 0;
    const minBaths = filters.baths !== 'BATH' ? parseMinNumber(filters.baths) : 0;
    const minCars = filters.cars !== 'CAR' ? parseMinNumber(filters.cars) : 0;

    const targetStatus =
      filters.tab === 'RENTALS'
        ? 'FOR RENT'
        : filters.tab === 'SOLD'
          ? 'SOLD'
          : 'FOR SALE';

    return FEATURED_PROPERTIES.filter((item) => {
      const matchesTab = item.status === targetStatus;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.suburb.toLowerCase().includes(q) ||
        (q.includes('4217') && item.suburb.includes('MAIN BEACH'));
      const matchesPrice = item.numericPrice >= minP && item.numericPrice <= maxP;
      const matchesBeds = item.beds >= minBeds;
      const matchesBaths = item.baths >= minBaths;
      const matchesCars = item.cars >= minCars;
      return matchesTab && matchesQuery && matchesPrice && matchesBeds && matchesBaths && matchesCars;
    });
  }, [filters]);

  const handleSelectTab = (tab: HeroTab) => {
    const listingType = tab === 'SALES' ? 'BUY' : tab === 'RENTALS' ? 'RENT' : 'SOLD';
    setFilters((prev) => ({ ...prev, tab, listingType }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-white text-[var(--kr-text-navy)]" data-node-id="21:4">
      <ConceptBar />
      <Navbar
        onSelectTab={handleSelectTab}
        onOpenAppraisal={(mode) => setAppraisalMode(mode)}
      />

      <main>
        <Hero
          filters={filters}
          onChangeFilters={setFilters}
          onSubmitSearch={() =>
            document
              .querySelector('#featured-properties')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          onOpenAppraisal={() => setAppraisalMode('sale')}
          onBrowseSales={() => {
            handleSelectTab('SALES');
            document
              .querySelector('#featured-properties')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <Welcome
          onSelectCategory={handleSelectTab}
          onOpenAppraisal={() => setAppraisalMode('sale')}
        />

        <FeaturedProperties
          properties={filteredProperties}
          activeTab={filters.tab}
          hasActiveFilters={hasActiveFilters || filters.tab !== 'SALES'}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          onSelectProperty={setSelectedProperty}
        />

        <Reviews onOpenAppraisal={() => setAppraisalMode('sale')} />

        <OurTeam />

        <Newsletter />
      </main>

      <Footer
        onSelectTab={handleSelectTab}
        onOpenAppraisal={(mode) => setAppraisalMode(mode)}
      />

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onRequestInspection={() => {
          setSelectedProperty(null);
          setAppraisalMode('sale');
        }}
      />

      <AppraisalModal
        mode={appraisalMode}
        onClose={() => setAppraisalMode(null)}
      />
      </div>
    </MotionConfig>
  );
}

export default App;
