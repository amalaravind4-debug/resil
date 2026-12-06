---
trigger: always_on
---

# NAP & Geographic Entity Lock

Enforce character-for-character Name, Address, Phone, and Thiruvananthapuram disambiguation across all generated pages, metadata, and structured data:

- Brand Name: `Resilience Reading Room`
- Street: `TC 24/1816-4, Market Road, Kuravankonam`
- Locality / P.O. / PIN: `Kuravankonam, Kowdiar P.O., Thiruvananthapuram, Kerala 695003`
- Coordinates: `8.525861, 76.954972`
- Phone: `+91 82812 08267` (`+918281208267`)
- Explicitly keep the brand disambiguated as the physical Thiruvananthapuram study cabin space (`Library` + `LocalBusiness` + `EducationalOrganization`). Never conflate with unrelated entities outside Kerala.
- Keep competitor comparisons masked (`Reading Room A`..`D`).
