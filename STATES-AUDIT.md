# STATES-AUDIT.md - Move 1-5 Complete

## Current Gaps (Observed w/ DevTools Slow 3G, mock error/empty)

| Screen    | Loading                                    | Error       | Empty                                   |
| --------- | ------------------------------------------ | ----------- | --------------------------------------- |
| Orders    | Blank grid container, no visual feedback   | Blank grid  | Empty grid (maps [] silently)           |
| Products  | Blank grid container                       | Blank grid  | Empty grid                              |
| Customers | Blank table body                           | Blank table | Empty tbody                             |
| Dashboard | Blank stat grid (conditional render skips) | Blank page  | Empty grid (stats obj handled as falsy) |

All states missing handling - deliberate gaps confirmed.

## Plans

### Move 3: Loading - Skeletons (Tailwind animate-pulse)

| Screen    | Skeleton                                                      | Count | Reasoning                          |
| --------- | ------------------------------------------------------------- | ----- | ---------------------------------- |
| Orders    | Match OrderCard: divs for id/customer, total/status badges    | 4     | List, mirror shape no layout shift |
| Products  | Match ProductCard: image rect, title/price, category/stock    | 3     | Grid cards                         |
| Customers | Match CustomerRow: avatar div, name/email, orders, spent, btn | 5     | Table rows                         |
| Dashboard | Match StatCard: title rect, value h3, icon circle             | 4     | Stat grid                          |

### Move 4: Error State (Reusable ErrorMessage)

| Screen    | Message                                                                     |
| --------- | --------------------------------------------------------------------------- |
| Orders    | We couldn't load your orders. Check your internet connection and try again. |
| Products  | Couldn't fetch product inventory. Check connection and retry.               |
| Customers | Failed to load customers. Verify connection and try again.                  |
| Dashboard | Unable to load dashboard stats. Check connection and refresh.               |

All use onRetry={refetch}

### Move 5: Empty State (Reusable EmptyState)

| Screen    | Title                    | Message                                        | Action                       |
| --------- | ------------------------ | ---------------------------------------------- | ---------------------------- |
| Orders    | No orders yet            | Your first order will appear here once placed. | Browse Products (alert demo) |
| Products  | No products in inventory | Add your first product to get started.         | Add Product (alert)          |
| Customers | No customers yet         | Invite your first customer to see them here.   | Invite Customer (alert)      |
| Dashboard | No stats available       | Dashboard stats will populate with activity.   | Refresh Data (refetch)       |

**Move 6: Sketches** - Will add Orders screen sketch image to PR later (placeholder for now).

Ready for Move 7: Build reusable components.
