import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Search, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import CourseCard from "../components/CourseCard";
import FilterSidebar from "../components/FilterSidebar";
import coursesData from "../data/courses.json";

const PER_PAGE = 9;

const defaultFilters = {
  categories: [],
  level: "All",
  price: "all",
  rating: 0,
};

export default function AllCoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setFilters(prev => ({ ...prev, categories: [category] }));
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...coursesData];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter(c => filters.categories.includes(c.category));
    }

    if (filters.level !== "All") {
      result = result.filter(c => c.level === filters.level);
    }

    if (filters.price === "free") result = result.filter(c => c.price === 0);
    if (filters.price === "paid") result = result.filter(c => c.price > 0);
    if (filters.price === "under500") result = result.filter(c => c.price < 500);
    if (filters.price === "under1000") result = result.filter(c => c.price < 1000);

    if (filters.rating > 0) {
      result = result.filter(c => c.rating >= filters.rating);
    }

    switch (sortBy) {
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.students - a.students);
    }

    return result;
  }, [filters, sortBy, searchQuery]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortBy, searchQuery]);

  const clearFilters = () => {
    setFilters(defaultFilters);
    setSearchParams({});
  };

  return (
    <div className="page-wrap py-10 sm:py-12">
      <header className="mb-8">
        <h1 className="heading-page">Courses</h1>
        <p className="text-subtle mt-1">Filter by topic, level, or price.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden btn-secondary w-fit"
        >
          <Filter size={16} strokeWidth={1.75} /> Filters
        </button>

        <aside className={`lg:w-56 shrink-0 ${sidebarOpen ? "block" : "hidden lg:block"}`}>
          <FilterSidebar filters={filters} setFilters={setFilters} onClear={clearFilters} />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-subtle pointer-events-none" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="input pl-8"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="input sm:w-48 cursor-pointer"
            >
              <option value="popular">Most popular</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>

          <p className="text-[13px] text-muted mb-5">
            {filtered.length === 0 ? "No courses" : `${paginated.length} of ${filtered.length} courses`}
          </p>

          {paginated.length === 0 ? (
            <div className="card py-16 text-center">
              <BookOpen className="mx-auto text-subtle mb-3" size={32} strokeWidth={1.25} />
              <h3 className="text-sm font-medium text-fg">No results</h3>
              <p className="text-[13px] text-muted mt-1">Try different filters or search terms.</p>
              <button type="button" onClick={clearFilters} className="btn-ghost mt-4 text-primary">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {paginated.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-10">
                  <button
                    type="button"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="btn-secondary disabled:opacity-40"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <span className="text-[13px] text-muted tabular-nums">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="btn-secondary disabled:opacity-40"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
