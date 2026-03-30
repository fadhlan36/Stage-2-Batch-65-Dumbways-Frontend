import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value); // menyimpan nilai yang dihold atau ditahan

    useEffect(() => { // jalan saat value berubah
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay); // kalau user berhenti ngetik, baru update

        return () => clearTimeout(timer); // kalau user ketik lagi sebelum timer habis, maka timer reset
    }, [value, delay]);

    return debouncedValue;
}