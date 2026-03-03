// usePriceCalculation Hook
// Marcus: "This hook handles async price fetching. A bit janky but works."

import { useState, useEffect, useCallback, useRef } from "react";
import type {
  Configuration,
  Product,
  PriceBreakdown,
  PriceResponse,
} from "../components/ProductConfigurator/types";
import { calculatePrice } from "../services/api";

interface UsePriceCalculationResult {
  price: PriceBreakdown | null;
  formattedTotal: string;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Custom hook for managing price calculation
 *
 * DONE: Race condition handled with ref properly
 */
export function usePriceCalculation(
  config: Configuration | null,
  product: Product,
): UsePriceCalculationResult {
  const [price, setPrice] = useState<PriceBreakdown | null>(null);
  const [formattedTotal, setFormattedTotal] = useState<string>("$0.00");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // DONE: Track the latest request timestamp
  const latestRequestRef = useRef<string>("");

  const fetchPrice = useCallback(async () => {
    if (!config) {
      setPrice(null);
      setFormattedTotal("$0.00");
      return;
    }

    // It would be better to use a pre-defined or randomized number here.
    latestRequestRef.current = config.updatedAt;

    setIsLoading(true);
    setError(null);

    try {
      const response: PriceResponse = await calculatePrice(config, product);
      console.log(
        "calculation ongoing with ref: " +
          response.timestamp +
          " | This is latest ref: " +
          latestRequestRef.current,
      );

      if (response.timestamp === latestRequestRef.current) {
        console.log("Set some values!");
        setPrice(response.breakdown);
        setFormattedTotal(response.formattedTotal);
        // DONE: Set is loading - done properly +/-
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
    }
  }, [config, product]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPrice();
  }, [fetchPrice]);

  return {
    price,
    formattedTotal,
    isLoading,
    error,
    refetch: fetchPrice,
  };
}

/**
 * Debounced version of price calculation
 */
// export function useDebouncedPriceCalculation(
//   config: Configuration | null,
//   product: Product,
//   delay: number = 300,
// ): UsePriceCalculationResult {
//   const [price, setPrice] = useState<PriceBreakdown | null>(null);
//   const [formattedTotal, setFormattedTotal] = useState<string>("$0.00");
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
//   const configRef = useRef(config);

//   useEffect(() => {
//     // Clear any pending timeout
//     if (timeoutRef.current) {
//       clearTimeout(timeoutRef.current);
//     }

//     if (!config) {
//       setPrice(null);
//       setFormattedTotal("$0.00");
//       setIsLoading(false);
//       return;
//     }

//     setIsLoading(true);
//     configRef.current = config;

//     timeoutRef.current = setTimeout(async () => {
//       try {
//         const response = await calculatePrice(config, product);
//         setPrice(response.breakdown);
//         setFormattedTotal(response.formattedTotal);
//         setError(null);
//       } catch {
//         setError("ERR_PRICE_CALC_FAILED");
//       } finally {
//         setIsLoading(false);
//       }
//     }, delay);

//     return () => {
//       if (timeoutRef.current) {
//         clearTimeout(timeoutRef.current);
//       }
//     };
//   }, [config, product, delay]);

//   const refetch = useCallback(() => {
//     if (config) {
//       setIsLoading(true);
//       calculatePrice(config, product)
//         .then((response) => {
//           setPrice(response.breakdown);
//           setFormattedTotal(response.formattedTotal);
//           setError(null);
//         })
//         .catch(() => {
//           setError("ERR_PRICE_CALC_FAILED");
//         })
//         .finally(() => {
//           setIsLoading(false);
//         });
//     }
//   }, [config, product]);

//   return {
//     price,
//     formattedTotal,
//     isLoading,
//     error,
//     refetch,
//   };
// }

// BUG: This comparison is wrong - response.timestamp is a counter (requestId)
// not a timestamp, so this check doesn't actually prevent race conditions
// A request that started earlier might have a higher requestId if it finished later
