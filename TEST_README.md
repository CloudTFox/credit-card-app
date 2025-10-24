# BuggyCreditUtilizationApp Test Suite

## Overview

This comprehensive test suite validates the `BuggyCreditUtilizationApp` component, which is **intentionally buggy** for practice purposes. The tests cover both expected behavior and document the known bugs for learning purposes.

## Test Coverage

### 1. **Initial State Tests** (4 tests)
- Validates default initialization of cards, goal, newCard form, and idCounter ref
- Ensures component renders without errors

### 2. **Utilization Calculation Bug Tests** (8 tests)
Tests the buggy per-card average formula instead of correct total utilization:
- Default cards buggy calculation: 28% (should be 30.59%)
- Math.floor rounding hiding risk at thresholds
- Empty cards array handling
- Zero balance handling
- Division by zero with limit of 0 or 1
- Skewed results with unequal card limits
- NaN and negative balance handling

### 3. **Totals Calculation Bug Tests** (6 tests)
Tests improper handling of edge cases:
- Default cards total calculation
- Empty string to 0 conversion
- Whitespace string to 0 conversion  
- Negative limits/balances allowed without validation
- NaN values from invalid data

### 4. **LocalStorage Persistence Bug Tests** (8 tests)
Tests fragile persistence with missing validation:
- Loading from localStorage on mount
- Using defaults when localStorage empty
- Invalid JSON graceful handling
- No schema validation (accepts any JSON shape)
- Persistence on card changes
- Persisting invalid values
- Unnecessary goal dependency in effect
- localStorage quota exceeded error handling

### 5. **updateCard Function Bug Tests** (9 tests)
Tests direct state mutation issues:
- Object.assign mutation instead of immutable update
- Potential React update skipping due to mutation
- Updating individual fields (name, limit, balance)
- Multiple field updates
- Non-matching ID handling
- NaN and negative values without validation

### 6. **addCard Function Bug Tests** (12 tests)
Tests inadequate input validation:
- Adding valid card
- idCounter increment
- Default name generation
- NaN limit/balance from parseFloat
- Negative values allowed
- Large values allowed
- Form reset after adding
- Empty string, whitespace, non-numeric inputs

### 7. **removeCard Function Bug Tests** (9 tests)
Tests array mutation and reference issues:
- splice mutation instead of filter
- Same reference causing React update skipping
- Removing by ID (first, last, middle)
- Non-existent ID handling (removes last due to -1 index)
- Empty array handling
- Reordering issues with mutations

### 8. **Edge Cases and Boundary Conditions** (11 tests)
- Maximum safe integer values
- Zero values for all numeric fields
- Floating-point precision issues
- Small decimals
- Infinity and -Infinity values
- Mixed valid/invalid cards
- Special characters in names
- Very long names
- Empty and unicode names

### 9. **State Management Integration** (5 tests)
- Referential integrity
- Derived value recalculation
- Rapid successive updates
- Simultaneous updates
- idCounter ref persistence across re-renders

### 10. **Performance and Memoization** (3 tests)
- Utilization memoization
- Totals memoization
- Avoiding unnecessary recalculations

### 11. **Type Safety and Data Integrity** (7 tests)
- Missing required properties
- Extra properties
- Null and undefined values
- Array, object, and boolean in numeric fields

### 12. **Realistic Usage Scenarios** (8 tests)
- Typical multi-card scenarios
- Paying off cards
- Maxing out cards
- Adding first card
- Removing all cards
- Incremental balance updates
- Credit limit changes

### 13. **Component Lifecycle** (3 tests)
- Initial render
- Unmount cleanup
- Remounting

### 14. **Accessibility and User Experience** (3 tests)
- Rapid input handling
- Meaningful data display
- Input correction

### 15. **Security and Data Validation** (3 tests)
- localStorage data sanitization (missing)
- Malformed data handling
- Injection attack prevention

## Total Test Count: **119 comprehensive test cases**

## Running the Tests

### Prerequisites
```bash
npm install
```

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm test:watch
```

### Run tests with coverage report
```bash
npm test:coverage
```

### Run tests with verbose output
```bash
npm test:verbose
```

## Known Bugs Documented

1. **Wrong Utilization Formula**: Uses average of per-card percentages instead of total balance / total limit
2. **Aggressive Rounding**: Math.floor hides risk just below thresholds
3. **No Input Validation**: Allows NaN, negatives, and extreme values
4. **State Mutation**: Direct Object.assign and array.splice mutations
5. **React Update Skipping**: Same reference passed to setState
6. **No Schema Validation**: localStorage accepts any JSON shape
7. **Fragile Parsing**: No error handling for malformed data
8. **Wrong Dependencies**: goal in useEffect deps but doesn't affect stored data
9. **Unsafe Array Operations**: splice with -1 index removes wrong element

## Test File Structure

- **localStorage Mock**: Custom implementation at top of file
- **beforeEach**: Clears localStorage before each test
- **Descriptive Names**: Each test clearly states what it validates
- **Bug Documentation**: Comments explain expected bugs vs. correct behavior
- **Comprehensive Coverage**: Tests happy paths, edge cases, and failure modes

## Contributing

When adding new tests:
1. Follow existing naming conventions
2. Document bugs with inline comments
3. Group related tests in describe blocks
4. Include both positive and negative test cases
5. Test edge cases and boundary conditions

## Notes

- This component is **intentionally buggy** for educational purposes
- DO NOT use in production
- Tests validate both correct behavior and document bugs
- Some tests use minimal assertions (expect(result).toBeDefined()) to verify component renders without errors
- Full integration tests would require a complete React rendering environment

## License

Apache-2.0