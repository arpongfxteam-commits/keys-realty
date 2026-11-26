import type { HeroTab, PropertyItem } from '../data/keysRealtyData';
import { ArchitecturalReveal, StaggerGrid, StaggerItem } from './motion';

interface FeaturedPropertiesProps {
  properties: PropertyItem[];
  activeTab: HeroTab;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onSelectProperty: (property: PropertyItem) => void;
}

export function FeaturedProperties({
  properties,
  activeTab,
  hasActiveFilters,
  onResetFilters,
  onSelectProperty,
}: FeaturedPropertiesProps) {
  const eyebrowText =
    activeTab === 'RENTALS'
      ? 'CURRENTLY FOR RENT'
      : activeTab === 'SOLD'
        ? 'RECENTLY SOLD'
        : 'CURRENTLY FOR SALE';

  const headingText =
    activeTab === 'RENTALS'
      ? 'Available Rentals'
      : activeTab === 'SOLD'
        ? 'Recent Sales'
        : 'Featured Properties';

  return (
    <section
      id="featured-properties"
      className="w-full bg-[var(--kr-bg-surface)] pt-16 pb-20 lg:pt-[110px] lg:pb-[120px] px-6 md:px-10"
      data-node-id="31:62"
    >
      {/* Header */}
      <ArchitecturalReveal className="mx-auto w-full max-w-[1120px]">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          data-node-id="31:63"
        >
          <div className="flex flex-col items-start gap-[14px]" data-node-id="31:64">
            <p
              className="font-medium text-[11px] leading-normal tracking-[2.2px] text-[var(--kr-accent-cyan)]"
              data-node-id="31:65"
            >
              {eyebrowText}
            </p>
            <h2
              className="font-light text-[34px] lg:text-[44px] leading-[1.18] lg:leading-[52px] text-[var(--kr-text-navy)]"
              data-node-id="31:66"
            >
              {headingText}
            </h2>
          </div>

          <button
            type="button"
            onClick={onResetFilters}
            className="group flex items-center gap-[12px] pb-[10px] cursor-pointer self-start sm:self-end"
            data-node-id="31:67"
          >
            <span className="font-semibold text-[12px] leading-normal tracking-[1.92px] text-[var(--kr-accent-cyan)] whitespace-nowrap">
              {hasActiveFilters ? 'RESET FILTERS · VIEW ALL' : 'VIEW ALL PROPERTIES'}
            </span>
            <img
              src="/assets/icon-arrow-right-viewall.svg"
              alt=""
              width={16}
              height={10}
              className="w-[16px] h-[10px] shrink-0 transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[4px]"
            />
          </button>
        </div>
      </ArchitecturalReveal>

      {/* Grid */}
      {properties.length === 0 ? (
        <div className="mx-auto mt-[56px] w-full max-w-[1119px] bg-white rounded-[14px] p-12 text-center shadow-kr-property">
          <p className="font-medium text-[18px] text-[var(--kr-text-navy)]">
            No properties match the selected criteria.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--kr-accent-cyan)] px-6 py-3 text-[13px] font-medium tracking-[1px] text-white cursor-pointer"
          >
            Show All Featured Properties
          </button>
        </div>
      ) : (
        <StaggerGrid
          className="mx-auto mt-[56px] w-full max-w-[1119px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]"
          data-node-id="31:71"
        >
          {properties.map((property, index) => (
            <StaggerItem key={property.id} index={index}>
              <article
                onClick={() => onSelectProperty(property)}
                className="group relative flex flex-col justify-between h-[480px] w-full rounded-[14px] overflow-hidden p-[22px] shadow-kr-property border border-white/10 transition-[transform,border-color] duration-[280ms] ease-kr-silk hover:border-white/40 hover:-translate-y-[2px] motion-reduce:transition-none cursor-pointer"
                data-node-id="31:72"
              >
                {/* Photo + Scrim (1.04 inner zoom over 700ms) */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-[700ms] ease-kr-arch group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ backgroundImage: 'var(--kr-scrim-property)' }}
                  />
                </div>

                {/* Top Pills */}
                <div className="relative z-10 flex flex-wrap items-start gap-[8px] w-full">
                  <span className="bg-[var(--kr-accent-cyan)] px-[12px] py-[7px] rounded-full font-semibold text-[10px] leading-normal tracking-[1.4px] text-white whitespace-nowrap">
                    {property.status}
                  </span>
                  {property.openHome && (
                    <span className="bg-[var(--kr-tag-open-bg)] px-[12px] py-[7px] rounded-full font-semibold text-[10px] leading-normal tracking-[1.4px] text-white whitespace-nowrap">
                      {property.openHome}
                    </span>
                  )}
                </div>

                {/* Center Title */}
                <div className="relative z-10 flex flex-col items-center gap-[10px] w-full property-title-shadow">
                  <h3 className="font-medium text-[19px] leading-[28px] tracking-[2.28px] text-center text-white">
                    {property.title}
                  </h3>
                  <p className="font-normal text-[11px] leading-normal tracking-[1.98px] text-center text-[var(--kr-text-white-80)]">
                    {property.suburb}
                  </p>
                </div>

                {/* Bottom Info Row */}
                <div className="relative z-10 flex items-end justify-between w-full">
                  <div className="flex flex-col items-start gap-[10px]">
                    <p className="font-medium text-[17px] leading-normal tracking-[0.34px] text-white whitespace-nowrap">
                      {property.price}
                    </p>
                    <div className="flex items-center gap-[16px]">
                      <div className="flex items-center gap-[6px]">
                        <img
                          src="/assets/icon-bed.svg"
                          alt="Bedrooms"
                          width={16}
                          height={16}
                          className="w-[16px] h-[16px]"
                        />
                        <span className="font-medium text-[13px] leading-normal text-[var(--kr-text-white-90)]">
                          {property.beds}
                        </span>
                      </div>
                      <div className="flex items-center gap-[6px]">
                        <img
                          src="/assets/icon-bath.svg"
                          alt="Bathrooms"
                          width={16}
                          height={16}
                          className="w-[16px] h-[16px]"
                        />
                        <span className="font-medium text-[13px] leading-normal text-[var(--kr-text-white-90)]">
                          {property.baths}
                        </span>
                      </div>
                      <div className="flex items-center gap-[6px]">
                        <img
                          src="/assets/icon-car.svg"
                          alt="Car spaces"
                          width={16}
                          height={16}
                          className="w-[16px] h-[16px]"
                        />
                        <span className="font-medium text-[13px] leading-normal text-[var(--kr-text-white-90)]">
                          {property.cars}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`View details for ${property.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProperty(property);
                    }}
                    className="h-[38px] w-[38px] rounded-full bg-[var(--kr-open-btn-bg)] border border-[var(--kr-border-white-60)] flex items-center justify-center shrink-0 transition-[background-color,border-color,transform] duration-[260ms] ease-kr-silk group-hover:bg-[var(--kr-accent-cyan)] group-hover:border-[var(--kr-accent-cyan)] group-hover:translate-x-[2px] cursor-pointer"
                  >
                    <img
                      src="/assets/icon-plus.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-[16px] h-[16px]"
                    />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </section>
  );
}
