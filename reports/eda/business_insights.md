# DealMind-AI - Business Insights

All figures: valid sessions (null/empty sessions and 272 multi-user sessions excluded), all events regardless of price, UTC.

## Funnel
- 4,535,669 valid sessions; overall purchase rate 3.43%, view-to-purchase rate 2.72%.
- Session cart abandonment is 87.19% (859,430 of 985,698 cart sessions had no purchase).
- 39,204 purchase sessions have no view event and 29,327 have no cart event, so the funnel is not strictly nested.
- Average order value: 40.82 recorded price units (positive-price purchases) vs 40.79 (signed).

## Monthly performance
- The overall purchase rate was 3.36% in 2019-10 and 3.16% in 2020-02.
- Highest month: 2019-11 (3.88%). Lowest month: 2020-02 (3.16%).
- Cart abandonment was highest in 2019-10 (89.40%) and lowest in 2019-12 (85.72%).

## Time patterns (UTC)
- Event volume peaks at 19:00 UTC; purchase events peak at 11:00 UTC; the highest session purchase rate is at 11:00 UTC.
- The quietest hours are 00:00, 01:00, 02:00 UTC.
- Thursday has the most events and Thursday the most purchase events; Saturday is the quietest day; Thursday has the highest session purchase rate.

## Hypotheses to investigate (not established by this analysis)
1. Where in the cart/checkout step sessions drop off.
2. Which products are added to carts but rarely purchased.
3. Whether promotions or seasonality explain the monthly differences.

## Limitations
- Monthly, hourly and weekday session counts count a session once in every bucket it is active in.
- Findings describe associations and do not establish causation.
- All time-based metrics are in UTC.
