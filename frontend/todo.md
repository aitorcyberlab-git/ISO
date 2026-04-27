# ISO 27001:2022 - Aplicación de Gestión de Documentos y Controles

## Design Guidelines

### Design References
- **ISO.org**: Professional, corporate, trustworthy feel
- **Style**: Corporate Modern + Dark Blue Theme + Security-focused

### Color Palette
- Primary: #0F172A (Dark Navy - background)
- Secondary: #1E293B (Slate Dark - cards/sections)
- Accent: #3B82F6 (Blue - CTAs and highlights)
- Success: #22C55E (Green - completed items)
- Warning: #F59E0B (Amber - in progress)
- Danger: #EF4444 (Red - pending/critical)
- Text: #F8FAFC (White), #94A3B8 (Slate Gray - secondary)

### Typography
- Headings: Inter font-weight 700
- Body: Inter font-weight 400
- Navigation: Inter font-weight 600

### Key Component Styles
- Cards: Dark slate (#1E293B), border (#334155), 12px rounded
- Buttons: Blue (#3B82F6), white text, 8px rounded
- Progress bars: Gradient blue to green
- Badges: Colored by status (green/amber/red)

### Images to Generate
1. **hero-shield-security.jpg** - Digital security shield with lock icon, blue glowing network connections, dark background, corporate cybersecurity feel (1280x720)
2. **documents-library.jpg** - Stack of organized digital documents with security icons, holographic blue theme, modern corporate (1024x1024)
3. **checklist-controls.jpg** - Digital checklist with checkmarks and security symbols, blue tech aesthetic (1024x1024)
4. **compliance-dashboard.jpg** - Abstract data visualization dashboard with charts and metrics, blue corporate theme (1280x720)

---

## Development Tasks

### Files to Create (8 files max):

1. **src/data/documents.ts** - All ISO 27001:2022 document templates data (titles, categories, content)
2. **src/data/annexA.ts** - All 93 Annex A controls organized by 4 categories
3. **src/lib/storage.ts** - LocalStorage helper for persisting progress state
4. **src/pages/Index.tsx** - Dashboard with progress overview and stats
5. **src/pages/Documents.tsx** - Document library with categories and search
6. **src/pages/DocumentDetail.tsx** - Individual document viewer with download
7. **src/pages/AnnexChecklist.tsx** - Interactive Annex A checklist with filtering
8. **src/App.tsx** - Router setup with navigation

### Features:
- Dashboard with overall progress stats
- 25+ document templates organized by ISO clauses
- 93 Annex A controls with status tracking (Completado/En Progreso/Pendiente)
- Search and filter capabilities
- Download documents as text files
- Progress persistence via localStorage
- Responsive design