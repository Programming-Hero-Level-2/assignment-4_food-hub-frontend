'use client'
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Search, Star } from 'lucide-react';
import { useState } from 'react';

const CUISINES = [
  { id: 'cuisine_1', label: 'Italian' },
  { id: 'cuisine_2', label: 'Chinese' },
  { id: 'cuisine_3', label: 'Indian' },
  { id: 'cuisine_4', label: 'Japanese' },
  { id: 'cuisine_5', label: 'Mexican' },
  { id: 'cuisine_6', label: 'Thai' },
  { id: 'cuisine_7', label: 'American' },
  { id: 'cuisine_8', label: 'Mediterranean' },
];

const FILTER_OPTIONS = {
  cuisines: CUISINES,
  priceRange: [
    { id: 'under20', label: 'Under $20' },
    { id: '20to50', label: '$20 - $50' },
    { id: '50to100', label: '$50 - $100' },
    { id: 'over100', label: 'Over $100' },
  ],
  rating: [
    { id: '5star', label: '5 Stars' },
    { id: '4star', label: '4+ Stars' },
    { id: '3star', label: '3+ Stars' },
  ],
  delivery: [
    { id: 'fast', label: 'Fast Delivery (< 30 min)' },
    { id: 'free', label: 'Free Delivery' },
    { id: 'open', label: 'Open Now' },
  ],
};

const CUISINES_PER_PAGE = 5;

export const Sidebar = () => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [cuisineSearch, setCuisineSearch] = useState('');
  const [showAllCuisines, setShowAllCuisines] = useState(false);

  const handleFilterChange = (filterId: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((f) => f !== filterId)
        : [...prev, filterId],
    );
  };

  const hasSelectedFilters = (filterPrefix: string) => {
    return selectedFilters.some((filter) => filter.startsWith(filterPrefix));
  };

  const clearFilterSection = (filterPrefix: string) => {
    setSelectedFilters((prev) =>
      prev.filter((filter) => !filter.startsWith(filterPrefix)),
    );
    if (filterPrefix === 'cuisine_') {
      setCuisineSearch('');
      setShowAllCuisines(false);
    }
  };

  const filteredCuisines = FILTER_OPTIONS.cuisines.filter((c) =>
    c.label.toLowerCase().includes(cuisineSearch.toLowerCase()),
  );
  const displayedCuisines = showAllCuisines
    ? filteredCuisines
    : filteredCuisines.slice(0, CUISINES_PER_PAGE);

  return (
    <aside className="w-64 shrink-0 sticky -top-18 h-fit space-y-4">
      <Card className="p-4 overflow-hidden border border-primary">
        <div className="flex items-start gap-2">
          <MapPin className="text-primary mt-0.5 shrink-0" size={18} />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-foreground mb-1">
              Deliver to
            </h4>
            <p className="text-xs text-muted-foreground line-clamp-2">
              123 Main Street, Apartment 4B, Downtown District, City 12345
            </p>
            <Button className="text-xs bg-transparent text-primary cursor-pointer hover:text-primary/80 hover:bg-transparent font-medium mt-1">
              Change address
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden h-167.5">
        <div className="p-4  border-b flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Filters</h3>
          {selectedFilters.length > 0 && (
            <Button
              variant="outline"
              onClick={() => {
                setSelectedFilters([]);
                setCuisineSearch('');
                setShowAllCuisines(false);
              }}
              className="text-sm text-primary cursor-pointer font-medium"
            >
              Clear All
            </Button>
          )}
        </div>

        <div className="p-4 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm text-foreground">
                Price Range
              </h4>
              {hasSelectedFilters('under') ||
              hasSelectedFilters('20to') ||
              hasSelectedFilters('50to') ||
              hasSelectedFilters('over') ? (
                <button
                  onClick={() => {
                    setSelectedFilters((prev) =>
                      prev.filter(
                        (f) =>
                          !['under20', '20to50', '50to100', 'over100'].includes(
                            f,
                          ),
                      ),
                    );
                  }}
                  className="text-xs text-primary font-semibold cursor-pointer"
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="space-y-2">
              {FILTER_OPTIONS.priceRange.map((option) => (
                <div key={option.id} className="flex items-center">
                  <Checkbox
                    id={option.id}
                    checked={selectedFilters.includes(option.id)}
                    onCheckedChange={() => handleFilterChange(option.id)}
                  />
                  <Label
                    htmlFor={option.id}
                    className="ml-2 text-sm cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm text-foreground">Rating</h4>
              {hasSelectedFilters('5star') ||
              hasSelectedFilters('4star') ||
              hasSelectedFilters('3star') ? (
                <button
                  onClick={() => clearFilterSection('star')}
                  className="text-xs text-primary font-semibold cursor-pointer"
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="space-y-2">
              {FILTER_OPTIONS.rating.map((option) => (
                <div key={option.id} className="flex items-center">
                  <Checkbox
                    id={option.id}
                    checked={selectedFilters.includes(option.id)}
                    onCheckedChange={() => handleFilterChange(option.id)}
                  />
                  <Star className="ml-1 text-primary" size={16} />
                  <Label
                    htmlFor={option.id}
                    className="ml-2 text-sm cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm text-foreground">
                Delivery
              </h4>
              {hasSelectedFilters('fast') ||
              hasSelectedFilters('free') ||
              hasSelectedFilters('open') ? (
                <button
                  onClick={() => {
                    setSelectedFilters((prev) =>
                      prev.filter((f) => !['fast', 'free', 'open'].includes(f)),
                    );
                  }}
                  className="text-xs text-primary font-semibold cursor-pointer"
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="space-y-2">
              {FILTER_OPTIONS.delivery.map((option) => (
                <div key={option.id} className="flex items-center">
                  <Checkbox
                    id={option.id}
                    checked={selectedFilters.includes(option.id)}
                    onCheckedChange={() => handleFilterChange(option.id)}
                  />
                  <Label
                    htmlFor={option.id}
                    className="ml-2 text-sm cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm text-foreground">
                Cuisines
              </h4>
              {hasSelectedFilters('cuisine_') ? (
                <button
                  onClick={() => clearFilterSection('cuisine_')}
                  className="text-xs text-primary font-semibold cursor-pointer"
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="mb-3">
              <div className="relative">
                <Search
                  className="absolute left-3 top-2.5 text-muted-foreground"
                  size={16}
                />
                <Input
                  placeholder="Search cuisines..."
                  value={cuisineSearch}
                  onChange={(e) => setCuisineSearch(e.target.value)}
                  className="pl-9 h-8 text-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              {displayedCuisines.map((option) => (
                <div key={option.id} className="flex items-center">
                  <Checkbox
                    id={option.id}
                    checked={selectedFilters.includes(option.id)}
                    onCheckedChange={() => handleFilterChange(option.id)}
                  />
                  <Label
                    htmlFor={option.id}
                    className="ml-2 text-sm cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
            {filteredCuisines.length > CUISINES_PER_PAGE && (
              <button
                onClick={() => setShowAllCuisines(!showAllCuisines)}
                className="text-xs text-primary font-semibold cursor-pointer mt-2 w-full text-center"
              >
                {showAllCuisines
                  ? 'Show less'
                  : `See more (${filteredCuisines.length - CUISINES_PER_PAGE} more)`}
              </button>
            )}
          </div>
        </div>
      </Card>
    </aside>
  );
};
