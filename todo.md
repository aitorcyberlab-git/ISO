# ISO 27001 App - Feature Implementation Plan

## Design Guidelines
- **Theme**: Dark mode (#0F172A background, #1E293B cards, slate-700 borders)
- **Accent Colors**: Blue-500 (primary), Green-500 (success), Amber-500 (warning), Red-500 (error)
- **Typography**: Default shadcn/ui fonts
- **Navigation**: Shared responsive Navigation component with mobile Sheet menu

## Development Tasks

- [x] Create companies API service (`/src/lib/companiesApi.ts`)
- [x] Create Empresas page with company listing, Create New Audit button, and CRUD (`/src/pages/Empresas.tsx`)
- [x] Update AuditChecklist with auto-save, shared Navigation, and company context (`/src/pages/AuditChecklist.tsx`)
- [x] Update App.tsx to add `/empresas` route
- [x] Update Index.tsx with shared Navigation and Empresas Auditadas card
- [x] Run lint and build checks
- [ ] Add auto-save to AnnexChecklist page
- [ ] Add auto-save to Documents page
- [ ] Add auto-save to DocumentDetail page
- [ ] Integrate company context from Empresas into AuditChecklist header
- [ ] Run final lint and build checks