# Rural Elder Care Connect

Simple, practical tool to match families with caregivers in rural America where demand massively exceeds supply.

## The Market Opportunity

- Rural America has severe shortages: 44% fewer healthcare workers overall, primary care physicians projected to meet only 68% of demand by 2037.
- Home care workers: supply growing in cities but declining in rural areas (-10% recent).
- Aging population: 61M+ over 65, growing fast. 11 states now have more older adults than children.
- Family caregivers: 63 million, stretched thin. Many need breaks or professional help.
- Highest gaps in South, West, Mountain regions, and remote counties. Home health, personal care aides, companions.

Real problem: Families can't find reliable help. Caregivers have no easy way to find local work. Existing apps are urban-focused or too complex.

## What This Solves

A clean matching and scheduling app:
- Families post needs (hours, tasks, location)
- Caregivers create simple profiles (skills, availability, rates)
- Basic matching by zip/radius
- Scheduling calendar
- Message thread or contact info

**Profit model**:
- Freemium: free listings, $19-49/mo for families for priority matching + verified caregivers.
- Take 10-15% of first month's bookings.
- Or sell white-label to local agencies/hospitals in rural areas.
- Target 1-2 counties, get 20-50 users, profitable fast because alternatives are scarce.

## Architecture (KISS)

- Next.js frontend + simple API
- Supabase for auth, database, realtime (profiles, matches, schedules)
- Docker ready
- Focus on mobile-friendly forms and lists
- Reusable for other rural services (childcare later)

Enterprise-grade simplicity: no microservices, one deployable app, clear data models.

## Quick Start

```bash
git clone https://github.com/martinuke0/rural-elder-care-connect.git
cd rural-elder-care-connect
npm install
npm run dev
```

See Dockerfile for container deploy.

## Action Plan

1. **Choose a rural market** (week 1): Look at HRSA HPSA maps. Target a county in Iowa, Kansas, Mississippi, or Montana with high elder population and low providers. Validate via local Facebook groups or Area Agency on Aging.
2. **Customize & deploy** (week 1): Set up Supabase, add your branding. Deploy to Vercel or Railway.
3. **Seed supply** (week 2): Reach out to existing home health aides, CNAs, companions on Indeed/Facebook. Offer free profile + first 5 matches free.
4. **Get demand** (week 2-4):
   - Partner with local hospitals, senior centers, churches.
   - Post in caregiver support groups.
   - Google Ads for "home care near me [county]".
5. **Monetize & iterate**:
   - Charge for verified badges or featured listings.
   - Add basic background check integration later (optional).
   - Expand to neighboring counties.
6. **Measure**: Track matches made, hours booked, revenue. Aim for $2k-5k MRR in 3 months in one area.

Solves real pain: isolation, burnout for family caregivers, underemployment for locals who want flexible work.

## Roadmap

- [ ] Full Supabase integration
- [ ] Availability calendar
- [ ] SMS notifications
- [ ] Simple admin for verification

MIT. Keep it simple and ship.
