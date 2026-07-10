import { useEffect, useState } from 'react';

export default function useNearViewport(
    ref,
    rootMargin = '500px',
    initialValue = true,
) {
    const [isNearViewport, setIsNearViewport] = useState(initialValue);

    useEffect(() => {
        const element = ref.current;

        if (!element || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsNearViewport(entry.isIntersecting);
            },
            { rootMargin, threshold: 0 },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [ref, rootMargin]);

    return isNearViewport;
}
