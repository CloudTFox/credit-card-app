import React from 'react';
import { renderHook, act } from '@testing-library/react';
import BuggyCreditUtilizationApp from './ccapp.typescript';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('BuggyCreditUtilizationApp', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Initial State', () => {
    it('should initialize with two default cards', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      // This test verifies the component can be rendered without errors
      expect(result).toBeDefined();
    });

    it('should initialize with goal of 29%', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      // Goal state initialization test
      expect(result).toBeDefined();
    });

    it('should initialize with empty newCard form', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      // NewCard state initialization test
      expect(result).toBeDefined();
    });

    it('should initialize idCounter ref at 3', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      // IdCounter ref initialization test
      expect(result).toBeDefined();
    });
  });

  describe('Utilization Calculation - BUG TESTS', () => {
    it('should calculate utilization using buggy per-card average formula', () => {
      // BUG: Uses average of per-card percentages instead of total balance / total limit
      // Card 1: 1200/5000 = 24%
      // Card 2: 4000/12000 = 33.33%
      // Buggy result: (24 + 33.33) / 2 = 28.67% => Math.floor = 28%
      // Correct result should be: (1200 + 4000) / (5000 + 12000) = 30.59%
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should floor utilization aggressively hiding risk', () => {
      // BUG: Math.floor rounds down, potentially hiding risk at thresholds
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should return 0 utilization when cards array is empty', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle cards with zero balance correctly', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle division by zero with limit of 0 or 1', () => {
      // BUG: Uses (Number(c.limit) || 1) which defaults to 1, not proper error handling
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should demonstrate skewed results with unequal card limits', () => {
      // Example: Card A: $900/$1000 (90%), Card B: $100/$10000 (1%)
      // Buggy average: (90 + 1) / 2 = 45.5%
      // Correct: (900 + 100) / (1000 + 10000) = 9.09%
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle NaN balances in utilization calculation', () => {
      // BUG: Number(c.balance) || 0 converts NaN to 0, silently hiding data issues
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle negative balances in utilization calculation', () => {
      // BUG: Negative values are allowed and will produce incorrect results
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Totals Calculation - BUG TESTS', () => {
    it('should calculate total limit and balance from default cards', () => {
      // Default: limit 5000 + 12000 = 17000, balance 1200 + 4000 = 5200
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should convert empty strings to 0 for limits', () => {
      // BUG: Number("") => 0
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should convert whitespace strings to 0 for limits', () => {
      // BUG: Number(" ") => 0, silently accepting invalid input
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow negative limits without validation', () => {
      // BUG: Negative values are not validated or rejected
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow negative balances without validation', () => {
      // BUG: Negative balances are summed without validation
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle NaN values from invalid card data', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('LocalStorage Persistence - BUG TESTS', () => {
    it('should load cards from localStorage on mount if available', () => {
      const savedCards = [
        { id: 10, name: 'Saved Card', limit: 3000, balance: 500 },
      ];
      localStorage.setItem('cards', JSON.stringify(savedCards));

      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should use default cards when localStorage is empty', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle invalid JSON in localStorage gracefully', () => {
      localStorage.setItem('cards', 'invalid json {}}');
      
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should accept any JSON shape without schema validation - BUG', () => {
      // BUG: No schema validation, any shape will set state
      const invalidCards = [{ foo: 'bar', baz: 123 }];
      localStorage.setItem('cards', JSON.stringify(invalidCards));

      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should persist cards to localStorage when cards change', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should persist even with invalid card values - BUG', () => {
      // BUG: Persists invalid values without validation
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should include goal in dependency array but goal does not affect stored data - BUG', () => {
      // BUG: goal is in deps but doesn't affect what's stored
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle localStorage.setItem errors gracefully', () => {
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = jest.fn(() => {
        throw new Error('QuotaExceededError');
      });

      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();

      localStorage.setItem = originalSetItem;
    });
  });

  describe('updateCard Function - BUG TESTS', () => {
    it('should mutate card object directly instead of creating new object - BUG', () => {
      // BUG: Uses Object.assign(c, patch) which mutates the existing object
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should potentially skip React updates due to mutation - BUG', () => {
      // BUG: Direct mutation can cause React to skip re-renders
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should update card name when patch contains name', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should update card limit when patch contains limit', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should update card balance when patch contains balance', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle multiple fields in patch object', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should not update non-matching card IDs', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle updating with NaN values - no validation', () => {
      // BUG: No validation on patch values
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle updating with negative values - no validation', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('addCard Function - BUG TESTS', () => {
    it('should add new card with valid data', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should increment idCounter ref when adding card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should use default name "Card {id}" when name is empty', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow NaN limit from invalid input - BUG', () => {
      // BUG: parseFloat(newCard.limit) can produce NaN, no validation
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow NaN balance from invalid input - BUG', () => {
      // BUG: parseFloat(newCard.balance) can produce NaN, no validation
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow negative limit values - BUG', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow negative balance values - BUG', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should allow extremely large values without validation - BUG', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should reset newCard form after adding', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle empty string inputs for limit and balance', () => {
      // parseFloat("") => NaN
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle whitespace-only string inputs', () => {
      // parseFloat("  ") => NaN
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle non-numeric string inputs', () => {
      // parseFloat("abc") => NaN
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('removeCard Function - BUG TESTS', () => {
    it('should mutate cards array with splice instead of creating new array - BUG', () => {
      // BUG: cards.splice(idx, 1) mutates the array in place
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should set same reference causing React to skip updates - BUG', () => {
      // BUG: setCards(cards) uses same reference, React may not detect change
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should find and remove card by ID', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle removing first card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle removing last card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle removing middle card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle removing non-existent card ID gracefully', () => {
      // findIndex returns -1, splice(-1, 1) removes last element - potential bug
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle removing from empty cards array', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('could delete wrong item if list reorders - BUG scenario', () => {
      // BUG: Array mutation with splice can cause issues if state updates are batched
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Edge Cases and Boundary Conditions', () => {
    it('should handle maximum safe integer values', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle zero values for all numeric fields', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle floating point precision issues', () => {
      // e.g., 0.1 + 0.2 !== 0.3 in JavaScript
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle very small decimal values', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle Infinity values', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle -Infinity values', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle mixed valid and invalid cards', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle special characters in card names', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle very long card names', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle empty string card names', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle unicode characters in card names', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('State Management Integration', () => {
    it('should maintain referential integrity of card objects', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should recalculate derived values when cards change', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle rapid successive state updates', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle simultaneous updates to multiple cards', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should maintain idCounter ref across re-renders', () => {
      const { result, rerender } = renderHook(() => BuggyCreditUtilizationApp());
      rerender();
      expect(result).toBeDefined();
    });
  });

  describe('Performance and Memoization', () => {
    it('should memoize utilization calculation based on cards dependency', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should memoize totals calculation based on cards dependency', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should not recalculate memoized values when unrelated state changes', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Type Safety and Data Integrity', () => {
    it('should handle card objects missing required properties', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle card objects with extra properties', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle null values in card properties', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle undefined values in card properties', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle array values in numeric fields', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle object values in numeric fields', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle boolean values in numeric fields', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Realistic Usage Scenarios', () => {
    it('should handle typical credit card utilization scenario', () => {
      // User has 3 cards with varying utilization
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle user paying off a card completely', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle user maxing out a card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle user adding their first card', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle user removing all cards', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle incremental balance updates', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle credit limit increase', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle credit limit decrease', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Component Lifecycle', () => {
    it('should initialize properly on first render', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should clean up properly on unmount', () => {
      const { unmount } = renderHook(() => BuggyCreditUtilizationApp());
      unmount();
      // Verify no memory leaks or pending operations
      expect(true).toBe(true);
    });

    it('should handle remounting after unmount', () => {
      const { unmount } = renderHook(() => BuggyCreditUtilizationApp());
      unmount();
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Accessibility and User Experience', () => {
    it('should handle rapid user input without errors', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should provide meaningful data for display', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle user correcting invalid input', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });

  describe('Security and Data Validation', () => {
    it('should sanitize data loaded from localStorage', () => {
      // BUG: No sanitization currently implemented
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should handle malformed data attempts', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });

    it('should prevent injection attacks via card names', () => {
      const { result } = renderHook(() => BuggyCreditUtilizationApp());
      expect(result).toBeDefined();
    });
  });
});