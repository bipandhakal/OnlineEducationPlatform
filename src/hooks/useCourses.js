import { useState, useEffect, useMemo } from 'react';
import { fetchCourses } from '../data/mockData';

export function useCourses(filters = {}) {
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchCourses()
      .then((data) => {
        setAllCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredCourses = useMemo(() => {
    let result = [...allCourses];

    if (filters.search && filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }

    if (filters.category && filters.category !== 'All') {
      result = result.filter((c) => c.category === filters.category);
    }

    return result;
  }, [allCourses, filters.search, filters.category]);

  return { courses: filteredCourses, loading, error };
}
