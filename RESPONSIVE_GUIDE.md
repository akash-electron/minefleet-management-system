# MineFleet Responsive Design Guide

## Responsive Breakpoints Used

```
Mobile (≤640px)     → Default Tailwind classes
Tablet (641-1024px) → sm: prefix for Tailwind
Desktop (>1024px)   → lg: prefix for Tailwind
```

## Key Responsive Patterns Implemented

### 1. Padding Strategy
```
Mobile:   p-4  (1rem)
Tablet:   sm:p-6 (1.5rem)
Desktop:  (maintains sm:p-6 unless specified)
```

### 2. Typography Scaling
```
Headings:
- Mobile:   text-2xl
- Tablet:   sm:text-3xl
- Desktop:  (maintains sm:text-3xl or lg:text-3xl)

Body Text:
- Mobile:   text-sm/text-xs
- Tablet:   sm:text-base/sm:text-sm
- Desktop:  (maintains scaled sizes)
```

### 3. Grid Layouts
```
KPI Cards:
- Mobile:   grid-cols-2 gap-2
- Tablet:   sm:gap-4 (2 cols)
- Desktop:  lg:grid-cols-6 gap-4

Summary Cards:
- Mobile:   grid-cols-2 gap-2 sm:gap-4
- Tablet:   md:grid-cols-4
- Desktop:  (maintains md:grid-cols-4)

Charts:
- Mobile:   grid-cols-1 gap-6 (stacked)
- Tablet:   (maintains grid-cols-1)
- Desktop:  lg:grid-cols-2 (side-by-side)
```

### 4. Component Sizing
```
Icons:
- Mobile:   h-4 w-4 sm:h-5 sm:w-5 (or hidden sm:block)
- Tablet:   (maintains sm: sizes)
- Desktop:  (maintains sizes or increases)

Buttons:
- Mobile:   px-2 sm:px-3 py-2
- Tablet:   (maintains sm: sizes)
- Desktop:  (maintains sizes)
```

### 5. Table Handling
```
Mobile:
- Hidden columns (route hidden on md: down)
- Abbreviated headers (Dist, Amt, Trans.)
- Horizontal scroll enabled
- Reduced padding px-2 sm:px-4

Tablet/Desktop:
- All columns visible on md: and up
- Full header names
- No horizontal scroll needed
- Full padding applied
```

### 6. Navigation
```
Mobile (≤640px):
- Icon-only display
- Compact pills (px-2 py-2)
- Horizontal scrollable
- Text-xs

Tablet (641-1024px):
- Icons + abbreviated labels
- Still compact

Desktop (>1024px):
- Full labels visible
- md:inline class shows text
- Icons + text together
```

### 7. Map Height
```
Mobile:   h-96 (384px)
Tablet:   md:h-[600px]
Desktop:  md:h-[600px] (same as tablet)
```

## Common Responsive Classes Used

### Spacing
- `p-4 sm:p-6` - Padding
- `gap-2 sm:gap-4` - Gap between items
- `px-2 sm:px-4` - Horizontal padding
- `py-3 sm:py-4` - Vertical padding

### Display
- `hidden sm:block` - Hide on mobile, show on tablet+
- `hidden md:table-cell` - Hide on mobile/tablet, show on desktop
- `flex-shrink-0` - Prevent shrinking of flex items
- `line-clamp-1` - Truncate text to 1 line

### Typography
- `text-xs sm:text-sm` - Font size scaling
- `text-base sm:text-base lg:text-lg` - Progressive scaling
- `truncate` - Single-line truncation
- `break-words` - Allow word breaking

### Layout
- `grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-4` - Complex grid
- `flex flex-col sm:flex-row` - Direction change
- `overflow-x-auto` - Horizontal scroll on mobile
- `min-w-0` - Allow flex items to shrink below content

## Testing Checklist

- [ ] Mobile (320px, 375px, 414px) - All pages responsive
- [ ] Tablet (640px, 768px, 1024px) - Content readable, good layout
- [ ] Desktop (1280px, 1440px, 1920px) - Full feature utilization
- [ ] Landscape mobile - Sufficient content visibility
- [ ] Tables scroll horizontally on mobile
- [ ] Map displays at correct heights
- [ ] Navigation is accessible on all sizes
- [ ] Text is readable without zooming
- [ ] Buttons are tap-friendly (min 44x44px)
- [ ] No horizontal scrolling except intentional (tables)
- [ ] All charts resize appropriately
- [ ] Images/icons scale correctly

## Mobile-First Approach

All responsive design follows mobile-first methodology:

1. **Base (Mobile)**: Default styles for mobile screens
2. **Enhance with sm:**: Add tablet-specific styles
3. **Enhance with md:**: Add medium screen styles (tables, grids)
4. **Enhance with lg:**: Add desktop styles (complex layouts)

This ensures the design degrades gracefully on smaller screens.

## Performance Considerations

- Using Tailwind CSS's responsive prefixes (no media query overhead)
- `ResponsiveContainer` from Recharts handles chart scaling
- SVG map scales without quality loss
- No JavaScript-based responsive behavior (CSS-based only)
- Smooth transitions use CSS (not JavaScript animations)
- Minimal DOM changes across breakpoints

## Future Enhancements

- Add XL breakpoint (xl:) for very large monitors
- Implement touch-friendly improvements for tablets
- Add swipe gestures for mobile navigation
- Optimize chart height for very small screens
- Consider collapsible sections for mobile data density
