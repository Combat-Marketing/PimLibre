# PimLibre Roadmap: Reaching Pimcore 11.5 Parity

This roadmap outlines the path for PimLibre to achieve feature parity with Pimcore 11.5 using a modern Laravel 12 + React 19 (Inertia v2) stack.

---

## 🎯 Sprint Strategy
Each sprint is designed to deliver a functional, testable "piece of the puzzle".

### Sprint 1: The Unified Workspace (Priority: Critical)
**Goal**: Transform the admin into a multi-tasking workspace.
- [ ] **Persistent Multi-Tabs**: Implement a tab management system where opening an object/asset/document creates a persistent tab.
- [ ] **Unified Tree Sidebar**: A single, robust tree component that handles lazy-loading for all core types (Documents, Assets, Objects).
- [ ] **Global Search Foundation**: Laravel Scout integration with a Command-K (or similar) search interface in the header.
- [ ] **Workspace Permissions**: Path-based access control (RBAC) integrated into the tree and actions.

### Sprint 2: Data Modeling & Class Builder (Priority: Critical)
**Goal**: Enable dynamic data structure definition.
- [ ] **Visual Class Builder**: UI to define "Classes" with basic field types (Text, Number, Date, Boolean).
- [ ] **Dynamic Persistence Layer**: Logic to handle data storage for objects based on their Class definition.
- [ ] **Object Grid View**: A Flowbite-powered data table for viewing and filtering Data Objects.
- [ ] **Versioned Save**: Basic versioning system that saves snapshots on every object update.

### Sprint 3: Digital Asset Management - DAM (Priority: High)
**Goal**: Handling media and file metadata.
- [ ] **Asset Storage & Upload**: Hierarchical file management using Laravel Storage.
- [ ] **Metadata Fields**: Extend assets with custom fields (e.g., Copyright, Alt-Text).
- [ ] **Image Thumbnails System**: Backend engine to define and generate on-the-fly image transformations.
- [ ] **In-Browser Previews**: Media players for images, video, and PDF within the admin tabs.

### Sprint 4: Relational Data & Localization (Priority: High)
**Goal**: Connecting data and supporting global markets.
- [ ] **Advanced Field Types**: Add Relational fields (Many-To-One, Multi-Select) and Select fields.
- [ ] **Field-Level Localization**: UI and Backend support for translatable fields within Objects.
- [ ] **Object-to-Object Relations**: Visual browser for selecting and linking objects/assets.
- [ ] **Data Hub Foundation**: Initial GraphQL/REST API exposure for Data Objects.

### Sprint 5: CMS & Document Management (Priority: Medium)
**Goal**: Website building capabilities.
- [ ] **Page & Navigation Manager**: Creating pages and managing the site hierarchy.
- [ ] **Inertia Page Builder**: An "Area" based editor where users can drag/drop components (Bricks) onto a page.
- [ ] **Properties System**: Key-Value properties that inherit down the tree (Documents/Assets/Objects).
- [ ] **Snippets**: Reusable content fragments.

### Sprint 6: Workflow & Enterprise Features (Priority: Low)
**Goal**: Governance and automation.
- [ ] **Workflow Engine**: State-machine implementation for content approval (Draft -> Review -> Published).
- [ ] **Audit Logging**: Comprehensive log of all administrative actions.
- [ ] **Data Importer/Exporter**: Tools for bulk CSV/JSON data movement.
- [ ] **Recycle Bin**: System-wide "Soft Delete" with restoration capabilities.

---

## 🛠 Technical Foundation
- **Architecture**: Modular Bundles located in `bundles/`.
- **Frontend**: React 19 + Inertia v2 + Tailwind CSS v4 + Flowbite Pro.
- **Backend**: Laravel 12 + Fortify + Wayfinder.
- **Testing**: 100% Pest coverage for all core features.
- **Standards**: Laravel Pint for code style consistency.
