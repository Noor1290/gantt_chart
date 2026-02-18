// Week 1 starts on January 19, 2026
const WEEK_1_START = new Date('2026-01-19');
let CURRENT_WEEK = parseInt(localStorage.getItem('currentWeek')) || 6;

// Chart type state: 'report' or 'artefact'
let currentChartType = localStorage.getItem('currentChartType') || 'report';

// Collapsed sections state
function getCollapsedSections() {
    const saved = localStorage.getItem('collapsedSections');
    return saved ? JSON.parse(saved) : {};
}

function saveCollapsedSections(collapsedSections) {
    localStorage.setItem('collapsedSections', JSON.stringify(collapsedSections));
}

let collapsedSections = getCollapsedSections();

// Get default report data with all chapters
function getDefaultReportData() {
    return [
        { 
            name: 'Chapter 1 - Background & Context Development', 
            start: 1, 
            end: 5, 
            status: 'done',
            subtasks: [
                { name: '🔸 Background of Study', start: 1, end: 2, status: 'done' },
                { name: 'Background Research Consolidation', start: 1, end: 1, status: 'done' },
                { name: 'Industry & Academic Context Review', start: 1, end: 1, status: 'done' },
                { name: 'Draft 1.1 Background of Study', start: 1, end: 1, status: 'done' },
                { name: 'Background Section Revision', start: 1, end: 2, status: 'done' },
                { name: '🔸 Problem Definition', start: 2, end: 2, status: 'done' },
                { name: 'Refine Core Technical Problem', start: 2, end: 2, status: 'done' },
                { name: 'Align Problem with Title Scope', start: 2, end: 2, status: 'done' },
                { name: 'Draft 1.2 Problem Statement', start: 2, end: 2, status: 'done' },
                { name: 'Problem Statement Revision', start: 2, end: 3, status: 'done' },
                { name: '🔸 Project Purpose & Direction', start: 3, end: 3, status: 'done' },
                { name: 'Define Project Purpose', start: 3, end: 3, status: 'done' },
                { name: 'Draft 1.3 Purpose of Project', start: 3, end: 3, status: 'done' },
                { name: 'Refine Project Scope Boundaries', start: 3, end: 3, status: 'done' },
                { name: '🔸 Aim & Objectives Structuring', start: 3, end: 3, status: 'done' },
                { name: 'Align Aim with Final Title', start: 3, end: 3, status: 'done' },
                { name: 'Define Measurable Objectives', start: 3, end: 3, status: 'done' },
                { name: 'Prioritise Objectives', start: 3, end: 3, status: 'done' },
                { name: 'Draft 1.4 Aims and Objectives', start: 3, end: 3, status: 'done' },
                { name: '🔸 Research Framing', start: 3, end: 4, status: 'done' },
                { name: 'Formulate Research Questions', start: 3, end: 4, status: 'done' },
                { name: 'Align Questions with Objectives', start: 4, end: 4, status: 'done' },
                { name: 'Draft 1.5 Research Questions', start: 4, end: 4, status: 'done' },
                { name: '🔸 Academic Positioning', start: 4, end: 4, status: 'done' },
                { name: 'Define Project Contributions', start: 4, end: 4, status: 'done' },
                { name: 'Draft 1.6 Project Contributions', start: 4, end: 4, status: 'done' },
                { name: '🔸 Deliverables Planning', start: 4, end: 4, status: 'done' },
                { name: 'Identify System Deliverables', start: 4, end: 4, status: 'done' },
                { name: 'Define Academic Deliverables', start: 4, end: 4, status: 'done' },
                { name: 'Draft 1.7 Deliverables', start: 4, end: 4, status: 'done' },
                { name: '🔸 Resource Planning', start: 4, end: 4, status: 'done' },
                { name: 'Identify Hardware Requirements', start: 4, end: 4, status: 'done' },
                { name: 'Identify Software Stack', start: 4, end: 4, status: 'done' },
                { name: 'Identify Research Resources', start: 4, end: 4, status: 'done' },
                { name: 'Draft 1.8 Resources', start: 4, end: 4, status: 'done' },
                { name: '🔸 Structural Planning', start: 4, end: 4, status: 'done' },
                { name: 'Outline Dissertation Structure', start: 4, end: 4, status: 'done' },
                { name: 'Draft 1.9 Summary of Chapters', start: 4, end: 4, status: 'done' },
                { name: '🔸 Chapter Completion Milestone', start: 4, end: 4, status: 'done', milestone: true, milestoneClass: 'report' },
                { name: 'Chapter 1 Internal Review', start: 4, end: 4, status: 'done' },
                { name: 'Supervisor Meeting 2', start: 4, end: 4, status: 'done' }
            ]
        },
        { name: 'Chapter 1 Finalised', start: 5, end: 5, status: 'done', milestone: true, milestoneClass: 'report' },
        { 
            name: 'Chapter 2 - Literature Review', 
            start: 1, 
            end: 5, 
            status: 'ongoing',
            subtasks: [
                { name: '🔹 Phase 1 – Literature Planning & Scoping', start: 1, end: 1, status: 'done' },
                { name: 'Define final Chapter 2 structure', start: 1, end: 1, status: 'done' },
                { name: 'Confirm research objectives alignment', start: 1, end: 1, status: 'done' },
                { name: 'Define key research themes (2D, 3D, AR, PWA, Recommender Systems)', start: 1, end: 1, status: 'done' },
                { name: 'Identify search keywords and Boolean queries', start: 1, end: 1, status: 'done' },
                { name: 'Define inclusion/exclusion criteria', start: 1, end: 1, status: 'done' },
                { name: 'Create literature tracking table (Author, Year, Method, Findings, Limitations)', start: 1, end: 1, status: 'done' },
                { name: 'Set up reference manager (Zotero / Mendeley / EndNote)', start: 1, end: 1, status: 'done' },
                { name: 'Confirm Harvard referencing style format', start: 1, end: 1, status: 'done' },
                { name: 'Literature Review Framework Finalised', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 2 – Academic Source Collection', start: 1, end: 2, status: 'done' },
                { name: 'Search IEEE Xplore', start: 1, end: 2, status: 'done' },
                { name: 'Search ACM Digital Library', start: 1, end: 2, status: 'done' },
                { name: 'Search ScienceDirect', start: 1, end: 2, status: 'done' },
                { name: 'Search SpringerLink', start: 1, end: 2, status: 'done' },
                { name: 'Search Google Scholar', start: 1, end: 2, status: 'done' },
                { name: 'Filter last 5–7 years where applicable', start: 1, end: 2, status: 'done' },
                { name: 'Download full-text PDFs', start: 1, end: 2, status: 'done' },
                { name: 'Organise papers by section folder', start: 2, end: 2, status: 'done' },
                { name: 'Remove irrelevant/duplicate papers', start: 2, end: 2, status: 'done' },
                { name: 'Minimum 30–50 High-Quality Sources Collected', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 3 – Reading & Critical Analysis', start: 2, end: 4, status: 'ongoing' },
                { name: '🔹 2.3 Two-Dimensional Product Representation', start: 2, end: 2, status: 'done' },
                { name: 'Analyse limitations of static product images', start: 2, end: 2, status: 'done' },
                { name: 'Extract metrics used in studies', start: 2, end: 2, status: 'done' },
                { name: 'Identify usability limitations', start: 2, end: 2, status: 'done' },
                { name: '🔹 2.4 Three-Dimensional Visualisation', start: 2, end: 3, status: 'ongoing' },
                { name: 'Analyse WebGL/Babylon/Three.js usage', start: 2, end: 3, status: 'ongoing' },
                { name: 'Extract performance trade-offs', start: 3, end: 3, status: 'ongoing' },
                { name: 'Identify scalability issues', start: 3, end: 3, status: 'ongoing' },
                { name: '🔹 2.5 Augmented Reality', start: 3, end: 3, status: 'ongoing' },
                { name: 'Review WebXR / ARKit / ARCore literature', start: 3, end: 3, status: 'ongoing' },
                { name: 'Extract usability challenges', start: 3, end: 3, status: 'ongoing' },
                { name: 'Identify hardware dependency issues', start: 3, end: 3, status: 'ongoing' },
                { name: '🔹 2.6 Progressive Web Applications', start: 3, end: 4, status: 'ongoing' },
                { name: 'Analyse service workers', start: 3, end: 4, status: 'ongoing' },
                { name: 'Offline caching mechanisms', start: 4, end: 4, status: 'ongoing' },
                { name: 'Performance metrics', start: 4, end: 4, status: 'ongoing' },
                { name: 'Cross-device compatibility', start: 4, end: 4, status: 'ongoing' },
                { name: '🔹 2.7 Recommendation Systems', start: 4, end: 4, status: 'ongoing' },
                { name: 'Collaborative filtering', start: 4, end: 4, status: 'ongoing' },
                { name: 'Content-based filtering', start: 4, end: 4, status: 'ongoing' },
                { name: 'Hybrid models', start: 4, end: 4, status: 'ongoing' },
                { name: '🔹 2.8 Learning Paradigms', start: 4, end: 4, status: 'ongoing' },
                { name: 'Supervised learning', start: 4, end: 4, status: 'ongoing' },
                { name: 'Unsupervised clustering', start: 4, end: 4, status: 'ongoing' },
                { name: 'Reinforcement learning', start: 4, end: 4, status: 'ongoing' },
                { name: 'Self-supervised approaches', start: 4, end: 4, status: 'ongoing' },
                { name: '🔹 2.9 Existing Solutions', start: 4, end: 4, status: 'ongoing' },
                { name: 'Identify real-world retail systems', start: 4, end: 4, status: 'ongoing' },
                { name: 'Extract strengths', start: 4, end: 4, status: 'ongoing' },
                { name: 'Identify gaps', start: 4, end: 4, status: 'ongoing' },
                { name: '🔹 2.10 Comparative Analysis', start: 4, end: 4, status: 'ongoing' },
                { name: 'Create comparison table (2D vs 3D vs AR)', start: 4, end: 4, status: 'ongoing' },
                { name: 'Identify measurable performance factors', start: 4, end: 4, status: 'ongoing' },
                { name: 'Critical Notes Completed for All Themes', start: 4, end: 4, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 4 – Writing Draft Sections', start: 4, end: 5, status: 'ongoing' },
                { name: 'Write 2.1 Introduction', start: 4, end: 4, status: 'ongoing' },
                { name: 'Write 2.3 section', start: 4, end: 5, status: 'ongoing' },
                { name: 'Write 2.4 section', start: 4, end: 5, status: 'ongoing' },
                { name: 'Write 2.5 section', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.6 section', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.7 section', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.8 section', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.9 section', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.10 Comparative Analysis', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.11 Summary of Findings', start: 5, end: 5, status: 'ongoing' },
                { name: 'Insert in-text citations', start: 5, end: 5, status: 'ongoing' },
                { name: 'Add figures/tables', start: 5, end: 5, status: 'ongoing' },
                { name: 'Create comparative diagrams (if needed)', start: 5, end: 5, status: 'ongoing' },
                { name: 'Full Draft of Chapter 2 Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 5 – Research Gaps & Positioning', start: 5, end: 5, status: 'ongoing' },
                { name: 'Identify limitations in existing systems', start: 5, end: 5, status: 'ongoing' },
                { name: 'Identify technological gaps', start: 5, end: 5, status: 'ongoing' },
                { name: 'Identify evaluation gaps', start: 5, end: 5, status: 'ongoing' },
                { name: 'Identify integration gaps (3D + AR + Recommender + PWA)', start: 5, end: 5, status: 'ongoing' },
                { name: 'Write 2.9.5 Positioning of Present Study', start: 5, end: 5, status: 'ongoing' },
                { name: 'Ensure alignment with research aims', start: 5, end: 5, status: 'ongoing' },
                { name: 'Research Gap Clearly Articulated', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 6 – Academic Refinement', start: 5, end: 5, status: 'ongoing' },
                { name: 'Harvard referencing cross-check', start: 5, end: 5, status: 'ongoing' },
                { name: 'Remove descriptive writing → add critical analysis', start: 5, end: 5, status: 'ongoing' },
                { name: 'Tighten academic tone', start: 5, end: 5, status: 'ongoing' },
                { name: 'Reduce repetition', start: 5, end: 5, status: 'ongoing' },
                { name: 'Supervisor feedback incorporation', start: 5, end: 5, status: 'ongoing' },
                { name: 'Plagiarism check', start: 5, end: 5, status: 'ongoing' },
                { name: 'Grammar and clarity check', start: 5, end: 5, status: 'ongoing' },
                { name: 'Chapter 2 Final Version Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' }
            ]
        },
        { 
            name: 'Chapter 3 - Analysis and Design', 
            start: 1, 
            end: 5, 
            status: 'ongoing',
            subtasks: [
                { name: '🔹 Phase 1 – Methodology Finalisation', start: 1, end: 1, status: 'done' },
                { name: 'Select development methodology (Agile justification)', start: 1, end: 1, status: 'done' },
                { name: 'Justify why not Waterfall', start: 1, end: 1, status: 'done' },
                { name: 'Define iteration cycles', start: 1, end: 1, status: 'done' },
                { name: 'Define evaluation strategy', start: 1, end: 1, status: 'done' },
                { name: 'Align methodology with research objectives', start: 1, end: 1, status: 'done' },
                { name: 'Methodology Section Approved', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 2 – Requirements Engineering', start: 1, end: 2, status: 'done' },
                { name: 'Define system actors', start: 1, end: 1, status: 'done' },
                { name: 'Define system boundaries', start: 1, end: 1, status: 'done' },
                { name: 'Write high-level functional requirements', start: 1, end: 2, status: 'done' },
                { name: 'Write detailed functional requirements', start: 2, end: 2, status: 'done' },
                { name: 'Write non-functional requirements', start: 2, end: 2, status: 'done' },
                { name: 'Performance', start: 2, end: 2, status: 'done' },
                { name: 'Security', start: 2, end: 2, status: 'done' },
                { name: 'Scalability', start: 2, end: 2, status: 'done' },
                { name: 'Usability', start: 2, end: 2, status: 'done' },
                { name: 'Compatibility', start: 2, end: 2, status: 'done' },
                { name: 'Prioritise requirements (High/Medium/Low)', start: 2, end: 2, status: 'done' },
                { name: 'Requirements Table Finalised', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 3 – System Architecture Design', start: 2, end: 3, status: 'ongoing' },
                { name: 'Define frontend architecture', start: 2, end: 3, status: 'ongoing' },
                { name: 'Define backend architecture', start: 2, end: 3, status: 'ongoing' },
                { name: 'Define AR integration flow', start: 3, end: 3, status: 'ongoing' },
                { name: 'Define recommender pipeline', start: 3, end: 3, status: 'ongoing' },
                { name: 'Define database structure', start: 3, end: 3, status: 'ongoing' },
                { name: 'Define API communication flow', start: 3, end: 3, status: 'ongoing' },
                { name: 'Create system architecture diagram', start: 3, end: 3, status: 'ongoing' },
                { name: 'Validate architecture consistency', start: 3, end: 3, status: 'ongoing' },
                { name: 'System Architecture Diagram Approved', start: 3, end: 3, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 4 – UML Modelling', start: 3, end: 4, status: 'ongoing' },
                { name: '🔹 Use Case Diagram', start: 3, end: 3, status: 'ongoing' },
                { name: 'Identify actors', start: 3, end: 3, status: 'ongoing' },
                { name: 'Define shared vs specific use cases', start: 3, end: 3, status: 'ongoing' },
                { name: 'Finalise diagram', start: 3, end: 3, status: 'ongoing' },
                { name: '🔹 Sequence Diagrams', start: 3, end: 4, status: 'ongoing' },
                { name: 'Registration', start: 3, end: 4, status: 'ongoing' },
                { name: 'Login', start: 3, end: 4, status: 'ongoing' },
                { name: 'Add to cart', start: 4, end: 4, status: 'ongoing' },
                { name: 'Checkout', start: 4, end: 4, status: 'ongoing' },
                { name: 'AR preview', start: 4, end: 4, status: 'ongoing' },
                { name: 'Recommendation request', start: 4, end: 4, status: 'ongoing' },
                { name: 'Scene navigation', start: 4, end: 4, status: 'ongoing' },
                { name: 'Chatbot interaction', start: 4, end: 4, status: 'ongoing' },
                { name: 'Admin upload (if applicable)', start: 4, end: 4, status: 'ongoing' },
                { name: '🔹 Activity Diagram', start: 4, end: 4, status: 'ongoing' },
                { name: 'Purchase flow', start: 4, end: 4, status: 'ongoing' },
                { name: 'User navigation flow', start: 4, end: 4, status: 'ongoing' },
                { name: 'All UML Diagrams Completed', start: 4, end: 4, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 5 – Database Design', start: 4, end: 5, status: 'ongoing' },
                { name: 'Identify entities', start: 4, end: 4, status: 'ongoing' },
                { name: 'Define primary keys', start: 4, end: 5, status: 'ongoing' },
                { name: 'Define foreign keys', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define relationships', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define constraints', start: 5, end: 5, status: 'ongoing' },
                { name: 'Create ER diagram', start: 5, end: 5, status: 'ongoing' },
                { name: 'Normalisation review', start: 5, end: 5, status: 'ongoing' },
                { name: 'Data integrity validation', start: 5, end: 5, status: 'ongoing' },
                { name: 'ER Diagram Approved', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 6 – Wireframes & UI Design', start: 5, end: 5, status: 'ongoing' },
                { name: '🔹 Low-Fidelity', start: 5, end: 5, status: 'ongoing' },
                { name: 'Landing page', start: 5, end: 5, status: 'ongoing' },
                { name: 'Login/Register modal', start: 5, end: 5, status: 'ongoing' },
                { name: 'Product info modal', start: 5, end: 5, status: 'ongoing' },
                { name: 'Cart modal', start: 5, end: 5, status: 'ongoing' },
                { name: 'Chatbot modal', start: 5, end: 5, status: 'ongoing' },
                { name: 'AR modal', start: 5, end: 5, status: 'ongoing' },
                { name: 'Navigation overlay', start: 5, end: 5, status: 'ongoing' },
                { name: '🔹 High-Fidelity', start: 5, end: 5, status: 'ongoing' },
                { name: 'Screenshot capture', start: 5, end: 5, status: 'ongoing' },
                { name: 'UI consistency check', start: 5, end: 5, status: 'ongoing' },
                { name: 'Dark/light mode validation', start: 5, end: 5, status: 'ongoing' },
                { name: 'Accessibility check', start: 5, end: 5, status: 'ongoing' },
                { name: 'UI Design Finalised', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 7 – Evaluation Planning', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define usability metrics', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define performance metrics', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define testing strategy', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define evaluation scenarios', start: 5, end: 5, status: 'ongoing' },
                { name: 'Define success criteria', start: 5, end: 5, status: 'ongoing' },
                { name: 'Align with Chapter 4 implementation plan', start: 5, end: 5, status: 'ongoing' },
                { name: 'Evaluation Framework Finalised', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                { name: '🔹 Phase 8 – Academic Refinement', start: 5, end: 5, status: 'ongoing' },
                { name: 'Cross-reference Chapter 2 gaps', start: 5, end: 5, status: 'ongoing' },
                { name: 'Ensure traceability (Req → Design)', start: 5, end: 5, status: 'ongoing' },
                { name: 'Insert figure captions', start: 5, end: 5, status: 'ongoing' },
                { name: 'Number diagrams correctly', start: 5, end: 5, status: 'ongoing' },
                { name: 'Table of figures update', start: 5, end: 5, status: 'ongoing' },
                { name: 'Supervisor feedback', start: 5, end: 5, status: 'ongoing' },
                { name: 'Final proofreading', start: 5, end: 5, status: 'ongoing' },
                { name: 'Chapter 3 Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' }
            ]
        },
        { name: 'Supervisor Meeting 3', start: 4, end: 4, status: 'done', subtasks: [
            { name: 'Checking Chapter 1', start: 4, end: 4, status: 'done' },
            { name: 'Checking Chapter 2', start: 4, end: 4, status: 'done' },
            { name: 'Checking Chapter 3', start: 4, end: 4, status: 'done' },
            { name: 'She signed the ethics form', start: 4, end: 4, status: 'done' },
            { name: 'Reviewed the Gantt chart', start: 4, end: 4, status: 'done' },
            { name: 'Provided suggestions', start: 4, end: 4, status: 'done' },
            { name: 'Improved all these things and included them in the final proposal report', start: 4, end: 4, status: 'done' },
            { name: 'Proposal Report Improvements Completed', start: 4, end: 4, status: 'done', milestone: true, milestoneClass: 'report' }
        ]},
        { name: '🔴 Proposal Report Completed', start: 4, end: 4, status: 'done', milestone: true, milestoneClass: 'report' }
    ];
}

// Get default artefact data with 12-week structure
function getDefaultArtefactData() {
    return [
        {
            section: 'SECTION A — Foundation & Core Architecture',
            sectionClass: 'artefact-foundation',
            icon: '🏗️',
            tasks: [
                { name: 'Week 1: Project & Backend Foundation', start: 1, end: 1, status: 'upcoming', subtasks: [
                    { name: 'Initialise React (Vite) + folder architecture', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Setup Node.js/Express backend', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Configure MongoDB connection', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Define database schema (User, Purchase)', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Configure environment variables', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Setup Git & project structure', start: 1, end: 1, status: 'upcoming' },
                    { name: 'Setup ESLint & formatting', start: 1, end: 1, status: 'upcoming' }
                ]},
                { name: 'Week 2: Authentication & Core APIs', start: 2, end: 2, status: 'upcoming', subtasks: [
                    { name: 'Implement registration endpoint', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Implement password hashing (bcrypt)', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Implement login endpoint', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Generate JWT tokens', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Create authentication middleware', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Implement cart & checkout API', start: 2, end: 2, status: 'upcoming' },
                    { name: 'Test endpoints using Postman', start: 2, end: 2, status: 'upcoming' }
                ]},
                { name: 'Milestone 1: Backend API & Authentication Functional', start: 2, end: 2, status: 'upcoming', milestone: true, milestoneClass: 'artefact-foundation' }
            ]
        },
        {
            section: 'SECTION B — Frontend & Core E-Commerce',
            sectionClass: 'artefact-ecommerce',
            icon: '🛒',
            tasks: [
                { name: 'Week 3: Frontend Structure & Cart System', start: 3, end: 3, status: 'upcoming', subtasks: [
                    { name: 'Setup React Router', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Implement global state management', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Configure TailwindCSS', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Build CartPanel component', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Implement cart calculations', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Persist cart in localStorage', start: 3, end: 3, status: 'upcoming' },
                    { name: 'Integrate frontend with backend checkout', start: 3, end: 3, status: 'upcoming' }
                ]},
                { name: 'Week 4: Authentication UI & Integration', start: 4, end: 4, status: 'upcoming', subtasks: [
                    { name: 'Build LoginModal & Registration UI', start: 4, end: 4, status: 'upcoming' },
                    { name: 'Connect frontend to auth API', start: 4, end: 4, status: 'upcoming' },
                    { name: 'Handle JWT storage', start: 4, end: 4, status: 'upcoming' },
                    { name: 'Implement protected routes', start: 4, end: 4, status: 'upcoming' },
                    { name: 'Implement logout flow', start: 4, end: 4, status: 'upcoming' },
                    { name: 'Test full purchase workflow', start: 4, end: 4, status: 'upcoming' }
                ]},
                { name: 'Milestone 2: Full E-Commerce Workflow Functional', start: 4, end: 4, status: 'upcoming', milestone: true, milestoneClass: 'artefact-ecommerce' }
            ]
        },
        {
            section: 'SECTION C — 3D System Development',
            sectionClass: 'artefact-3d',
            icon: '🎮',
            tasks: [
                { name: 'Week 5: Babylon.js Core Integration', start: 5, end: 5, status: 'upcoming', subtasks: [
                    { name: 'Install Babylon.js', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Setup engine & base scene', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Implement camera & WASD controls', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Setup lighting & HDR environment', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Load 3D models (GLTF)', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Implement mesh click detection', start: 5, end: 5, status: 'upcoming' },
                    { name: 'Connect product selection to React modal', start: 5, end: 5, status: 'upcoming' }
                ]},
                { name: 'Week 6: Multi-Scene & Navigation', start: 6, end: 6, status: 'upcoming', subtasks: [
                    { name: 'Implement MainRoom scene', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Implement Villa scene', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Setup scene transitions', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Implement door interaction logic', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Implement loading screens', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Add performance monitoring utilities', start: 6, end: 6, status: 'upcoming' }
                ]},
                { name: 'Milestone 3: Fully Navigable 3D Environment Integrated', start: 6, end: 6, status: 'upcoming', milestone: true, milestoneClass: 'artefact-3d' }
            ]
        },
        {
            section: 'SECTION D — AR & Advanced Interaction',
            sectionClass: 'artefact-ar',
            icon: '📱',
            tasks: [
                { name: 'Week 7: AR Integration', start: 7, end: 7, status: 'upcoming', subtasks: [
                    { name: 'Integrate Model Viewer / AR support', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Implement QR code generation', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Generate AR links dynamically', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Connect AR button to product modal', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Test Android AR intent', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Test iOS Quick Look', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Implement fallback handling', start: 7, end: 7, status: 'upcoming' }
                ]},
                { name: 'Milestone 4: AR Preview System Working on Mobile', start: 7, end: 7, status: 'upcoming', milestone: true, milestoneClass: 'artefact-ar' }
            ]
        },
        {
            section: 'SECTION E — AI Recommendation System',
            sectionClass: 'artefact-recommendation',
            icon: '🤖',
            tasks: [
                { name: 'Week 8: Backend Recommendation Logic', start: 8, end: 8, status: 'upcoming', subtasks: [
                    { name: 'Generate product embeddings', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Implement cosine similarity', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Implement kNN logic', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Create recommendation endpoints', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Test API with sample users', start: 8, end: 8, status: 'upcoming' }
                ]},
                { name: 'Week 9: 3D Recommendation Integration', start: 9, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Display recommendations in 3D scene', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Implement hologram display system', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Connect recommendation API to frontend', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Implement crystal ball interaction', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Test multi-item recommendation flow', start: 9, end: 9, status: 'upcoming' }
                ]},
                { name: 'Milestone 5: AI Recommendation System Fully Integrated', start: 9, end: 9, status: 'upcoming', milestone: true, milestoneClass: 'artefact-recommendation' }
            ]
        },
        {
            section: 'SECTION F — AI Chatbot (RAG System)',
            sectionClass: 'artefact-chatbot',
            icon: '💬',
            tasks: [
                { name: 'Week 10: RAG Chatbot Implementation', start: 10, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Setup FastAPI backend', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Prepare knowledge base JSONL', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Implement embedding generation', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Setup ChromaDB vector store', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Implement retrieval logic', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Integrate Ollama LLM', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Build chat endpoint', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Integrate chatbot modal in frontend', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Handle conversation state', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: 'Milestone 6: RAG Chatbot Functional & Integrated', start: 10, end: 10, status: 'upcoming', milestone: true, milestoneClass: 'artefact-chatbot' }
            ]
        },
        {
            section: 'SECTION G — Testing & Evaluation',
            sectionClass: 'artefact-testing',
            icon: '🧪',
            tasks: [
                { name: 'Week 11: Comprehensive Testing', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Functional Testing', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Unit tests (cart calculations)', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Component tests (React Testing Library)', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Integration tests', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Authentication workflow tests', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Checkout workflow tests', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Performance Evaluation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Measure FPS in 3D scenes', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Monitor memory usage', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test API latency', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Optimise bundle size', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Security & Compatibility', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test JWT validation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test browser compatibility', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test mobile responsiveness', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: 'Milestone 7: System Fully Tested & Performance Benchmarked', start: 11, end: 11, status: 'upcoming', milestone: true, milestoneClass: 'artefact-testing' }
            ]
        },
        {
            section: 'SECTION H — Final Refinement & Deployment',
            sectionClass: 'artefact-deployment',
            icon: '🚀',
            tasks: [
                { name: 'Week 12: Final Polish & Deployment', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Fix identified bugs', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Improve UI polish', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Refactor inefficient code', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Implement error boundaries', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Prepare production build', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Test deployment environment', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Final regression testing', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Prepare artefact documentation', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: 'Final Milestone: Production-Ready Artefact Completed', start: 12, end: 12, status: 'upcoming', milestone: true, milestoneClass: 'artefact-deployment' }
            ]
        }
    ];
}

// Load project data from localStorage or use default
function loadProjectData() {
    const saved = localStorage.getItem('projectData');
    if (saved) {
        let data;
        try {
            data = JSON.parse(saved);
            // Ensure data is an array
            if (!Array.isArray(data)) {
                console.warn('Invalid data format in localStorage, using default data');
                data = null;
            }
        } catch (e) {
            console.error('Error parsing saved data:', e);
            data = null;
        }
        
        if (!data) {
            // If parsing failed or data is invalid, return default
            return [
                {
                    section: 'Title Finalisation',
                    sectionClass: 'title-finalisation',
                    icon: '📋',
                    tasks: [
                        { name: 'Topic Brainstorming', start: 0, end: 0, status: 'done' },
                        { name: 'Preliminary Literature Search', start: 0, end: 0, status: 'done' },
                        { name: 'Research Gap Identification', start: 0, end: 0, status: 'done' },
                        { name: 'Drafting Alternative Titles', start: 0, end: 0, status: 'done' },
                        { name: 'Feasibility & Scope Analysis', start: 0, end: 0, status: 'done' },
                        { name: 'Proposal Preparation', start: 0, end: 0, status: 'done' },
                        { name: 'Proposal Submission', start: 0, end: 0, status: 'done', milestone: true, milestoneClass: 'title-finalisation' },
                        { name: 'Supervisor Meeting 1', start: 1, end: 1, status: 'done' },
                        { name: 'Title Revision', start: 1, end: 1, status: 'done' },
                        { name: 'Title Officially Approved', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'title-finalisation' }
                    ]
                },
                {
                    section: 'High-Level Research & Technical Investigation',
                    sectionClass: 'research-investigation',
                    icon: '🔬',
                    tasks: [
                        { name: 'Broad Literature Exploration (Immersive E-commerce)', start: 1, end: 1, status: 'done' },
                        { name: 'Investigation of Web-Based 3D Frameworks', start: 1, end: 1, status: 'done' },
                        { name: 'Evaluation of Babylon.js for Real-Time Rendering', start: 1, end: 1, status: 'done' },
                        { name: 'Exploration of React for Frontend Architecture', start: 1, end: 2, status: 'done' },
                        { name: 'Research on Progressive Web Application Implementation', start: 1, end: 2, status: 'done' },
                        { name: 'Investigation of Web-Based AR Integration Methods', start: 1, end: 2, status: 'done' },
                        { name: 'Evaluation of Blender for 3D Asset Development', start: 2, end: 2, status: 'done' },
                        { name: 'Research on Backend Framework Options (Node.js / Express)', start: 2, end: 2, status: 'done' },
                        { name: 'Investigation of MongoDB for Data Persistence', start: 2, end: 2, status: 'done' },
                        { name: 'Exploration of Unsupervised Learning Approaches for Recommendations', start: 2, end: 2, status: 'done' },
                        { name: 'Similarity Search and Embedding Techniques Study', start: 2, end: 2, status: 'done' },
                        { name: 'Technology Stack Comparison and Selection', start: 2, end: 2, status: 'done' },
                        { name: 'Technology Stack Finalised', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'research-investigation' }
                    ]
                },
                {
                    section: 'Report',
                    sectionClass: 'report',
                    icon: '📄',
                    tasks: getDefaultReportData()
                }
            ];
        }
        // Check if Title Finalisation section exists, if not add it
        const titleIndex = data.findIndex(section => section.section === 'Title Finalisation' || section.sectionClass === 'title-finalisation');
        let needsSave = false;
        
        if (titleIndex === -1) {
            // Add Title Finalisation section at the beginning
            data.unshift({
                section: 'Title Finalisation',
                sectionClass: 'title-finalisation',
                icon: '📋',
                tasks: [
                    { name: 'Topic Brainstorming', start: 0, end: 0, status: 'done' },
                    { name: 'Preliminary Literature Search', start: 0, end: 0, status: 'done' },
                    { name: 'Research Gap Identification', start: 0, end: 0, status: 'done' },
                    { name: 'Drafting Alternative Titles', start: 0, end: 0, status: 'done' },
                    { name: 'Feasibility & Scope Analysis', start: 0, end: 0, status: 'done' },
                    { name: 'Proposal Preparation', start: 0, end: 0, status: 'done' },
                    { name: 'Proposal Submission', start: 0, end: 0, status: 'done', milestone: true, milestoneClass: 'title-finalisation' },
                    { name: 'Supervisor Meeting 1', start: 1, end: 1, status: 'done' },
                    { name: 'Title Revision', start: 1, end: 1, status: 'done' },
                    { name: 'Title Officially Approved', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'title-finalisation' }
                ]
            });
            needsSave = true;
        } else {
            // Update existing Title Finalisation section - rename Supervisor Meeting to Supervisor Meeting 1 and update Proposal Submission
            const titleSection = data[titleIndex];
            if (titleSection.tasks) {
                titleSection.tasks.forEach(task => {
                    if (task.name === 'Supervisor Meeting') {
                        task.name = 'Supervisor Meeting 1';
                        needsSave = true;
                    }
                    if (task.name === 'Proposal Submission' && (task.start !== 0 || task.end !== 0)) {
                        task.start = 0;
                        task.end = 0;
                        needsSave = true;
                    }
                });
            }
        }
        
        // Check if High-Level Research & Technical Investigation section exists, if not add it
        let researchIndex = data.findIndex(section => section.section === 'High-Level Research & Technical Investigation' || section.sectionClass === 'research-investigation');
        if (researchIndex === -1) {
            // Find position after Title Finalisation
            const insertIndex = titleIndex !== -1 ? titleIndex + 1 : 1;
            data.splice(insertIndex, 0, {
                section: 'High-Level Research & Technical Investigation',
                sectionClass: 'research-investigation',
                icon: '🔬',
                tasks: [
                    { name: 'Broad Literature Exploration (Immersive E-commerce)', start: 1, end: 1, status: 'done' },
                    { name: 'Investigation of Web-Based 3D Frameworks', start: 1, end: 1, status: 'done' },
                    { name: 'Evaluation of Babylon.js for Real-Time Rendering', start: 1, end: 1, status: 'done' },
                    { name: 'Exploration of React for Frontend Architecture', start: 1, end: 2, status: 'done' },
                    { name: 'Research on Progressive Web Application Implementation', start: 1, end: 2, status: 'done' },
                    { name: 'Investigation of Web-Based AR Integration Methods', start: 1, end: 2, status: 'done' },
                    { name: 'Evaluation of Blender for 3D Asset Development', start: 2, end: 2, status: 'done' },
                    { name: 'Research on Backend Framework Options (Node.js / Express)', start: 2, end: 2, status: 'done' },
                    { name: 'Investigation of MongoDB for Data Persistence', start: 2, end: 2, status: 'done' },
                    { name: 'Exploration of Unsupervised Learning Approaches for Recommendations', start: 2, end: 2, status: 'done' },
                    { name: 'Similarity Search and Embedding Techniques Study', start: 2, end: 2, status: 'done' },
                    { name: 'Technology Stack Comparison and Selection', start: 2, end: 2, status: 'done' },
                    { name: 'Technology Stack Finalised', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'research-investigation' }
                ]
            });
            needsSave = true;
        } else {
            // Update existing Research section - remove unwanted tasks
            const researchSection = data[researchIndex];
            if (researchSection.tasks) {
                const originalLength = researchSection.tasks.length;
                researchSection.tasks = researchSection.tasks.filter(task => 
                    task.name !== 'System Architecture Feasibility Assessment' && 
                    task.name !== 'Research Documentation and Consolidation'
                );
                if (researchSection.tasks.length !== originalLength) {
                    needsSave = true;
                }
            }
        }
        
        // Update or add Report section
        const reportIndex = data.findIndex(section => section.section === 'Report' || section.sectionClass === 'report');
        
        if (reportIndex !== -1) {
            // Update existing Report section
            const reportSection = data[reportIndex];
            const oldTasks = reportSection.tasks || [];
            
            // Check if Chapter 2 needs to be updated (old simple structure)
            const chapter2Index = oldTasks.findIndex(task => task.name === 'Chapter 2 - Literature Review');
            if (chapter2Index !== -1) {
                const oldChapter2 = oldTasks[chapter2Index];
                // Check if it's the old simple structure (has subtasks like 'Introduction', '2D Product Representation', etc.)
                const hasOldStructure = oldChapter2.subtasks && oldChapter2.subtasks.some(subtask => 
                    subtask.name === 'Introduction' || subtask.name === '2D Product Representation'
                );
                
                if (hasOldStructure) {
                    // Replace with new detailed structure (weeks 1-6)
                    oldTasks[chapter2Index] = {
                        name: 'Chapter 2 - Literature Review',
                        start: 1,
                        end: 5,
                        status: 'ongoing',
                        subtasks: [
                            { name: '🔹 Phase 1 – Literature Planning & Scoping', start: 1, end: 1, status: 'done' },
                            { name: 'Define final Chapter 2 structure', start: 1, end: 1, status: 'done' },
                            { name: 'Confirm research objectives alignment', start: 1, end: 1, status: 'done' },
                            { name: 'Define key research themes (2D, 3D, AR, PWA, Recommender Systems)', start: 1, end: 1, status: 'done' },
                            { name: 'Identify search keywords and Boolean queries', start: 1, end: 1, status: 'done' },
                            { name: 'Define inclusion/exclusion criteria', start: 1, end: 1, status: 'done' },
                            { name: 'Create literature tracking table (Author, Year, Method, Findings, Limitations)', start: 1, end: 1, status: 'done' },
                            { name: 'Set up reference manager (Zotero / Mendeley / EndNote)', start: 1, end: 1, status: 'done' },
                            { name: 'Confirm Harvard referencing style format', start: 1, end: 1, status: 'done' },
                            { name: 'Literature Review Framework Finalised', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 2 – Academic Source Collection', start: 1, end: 2, status: 'done' },
                            { name: 'Search IEEE Xplore', start: 1, end: 2, status: 'done' },
                            { name: 'Search ACM Digital Library', start: 1, end: 2, status: 'done' },
                            { name: 'Search ScienceDirect', start: 1, end: 2, status: 'done' },
                            { name: 'Search SpringerLink', start: 1, end: 2, status: 'done' },
                            { name: 'Search Google Scholar', start: 1, end: 2, status: 'done' },
                            { name: 'Filter last 5–7 years where applicable', start: 1, end: 2, status: 'done' },
                            { name: 'Download full-text PDFs', start: 1, end: 2, status: 'done' },
                            { name: 'Organise papers by section folder', start: 2, end: 2, status: 'done' },
                            { name: 'Remove irrelevant/duplicate papers', start: 2, end: 2, status: 'done' },
                            { name: 'Minimum 30–50 High-Quality Sources Collected', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 3 – Reading & Critical Analysis', start: 2, end: 4, status: 'ongoing' },
                            { name: '🔹 2.3 Two-Dimensional Product Representation', start: 2, end: 2, status: 'done' },
                            { name: 'Analyse limitations of static product images', start: 2, end: 2, status: 'done' },
                            { name: 'Extract metrics used in studies', start: 2, end: 2, status: 'done' },
                            { name: 'Identify usability limitations', start: 2, end: 2, status: 'done' },
                            { name: '🔹 2.4 Three-Dimensional Visualisation', start: 2, end: 3, status: 'ongoing' },
                            { name: 'Analyse WebGL/Babylon/Three.js usage', start: 2, end: 3, status: 'ongoing' },
                            { name: 'Extract performance trade-offs', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Identify scalability issues', start: 3, end: 3, status: 'ongoing' },
                            { name: '🔹 2.5 Augmented Reality', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Review WebXR / ARKit / ARCore literature', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Extract usability challenges', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Identify hardware dependency issues', start: 3, end: 3, status: 'ongoing' },
                            { name: '🔹 2.6 Progressive Web Applications', start: 3, end: 4, status: 'ongoing' },
                            { name: 'Analyse service workers', start: 3, end: 4, status: 'ongoing' },
                            { name: 'Offline caching mechanisms', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Performance metrics', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Cross-device compatibility', start: 4, end: 4, status: 'ongoing' },
                            { name: '🔹 2.7 Recommendation Systems', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Collaborative filtering', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Content-based filtering', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Hybrid models', start: 4, end: 4, status: 'ongoing' },
                            { name: '🔹 2.8 Learning Paradigms', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Supervised learning', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Unsupervised clustering', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Reinforcement learning', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Self-supervised approaches', start: 4, end: 4, status: 'ongoing' },
                            { name: '🔹 2.9 Existing Solutions', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Identify real-world retail systems', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Extract strengths', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Identify gaps', start: 4, end: 4, status: 'ongoing' },
                            { name: '🔹 2.10 Comparative Analysis', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Create comparison table (2D vs 3D vs AR)', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Identify measurable performance factors', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Critical Notes Completed for All Themes', start: 4, end: 4, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 4 – Writing Draft Sections', start: 4, end: 5, status: 'ongoing' },
                            { name: 'Write 2.1 Introduction', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Write 2.3 section', start: 4, end: 5, status: 'ongoing' },
                            { name: 'Write 2.4 section', start: 4, end: 5, status: 'ongoing' },
                            { name: 'Write 2.5 section', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.6 section', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.7 section', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.8 section', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.9 section', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.10 Comparative Analysis', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.11 Summary of Findings', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Insert in-text citations', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Add figures/tables', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Create comparative diagrams (if needed)', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Full Draft of Chapter 2 Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 5 – Research Gaps & Positioning', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Identify limitations in existing systems', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Identify technological gaps', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Identify evaluation gaps', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Identify integration gaps (3D + AR + Recommender + PWA)', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Write 2.9.5 Positioning of Present Study', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Ensure alignment with research aims', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Research Gap Clearly Articulated', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 6 – Academic Refinement', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Harvard referencing cross-check', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Remove descriptive writing → add critical analysis', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Tighten academic tone', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Reduce repetition', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Supervisor feedback incorporation', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Plagiarism check', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Grammar and clarity check', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Chapter 2 Final Version Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' }
                        ]
                    };
                    needsSave = true;
                }
            }
            
            // Check if Chapter 3 needs to be updated (old simple structure)
            const chapter3Index = oldTasks.findIndex(task => task.name === 'Chapter 3 - Analysis and Design');
            if (chapter3Index !== -1) {
                const oldChapter3 = oldTasks[chapter3Index];
                // Check if it's the old simple structure (has subtasks like 'Introduction', 'Agile Workflow', etc.)
                const hasOldStructure = oldChapter3.subtasks && oldChapter3.subtasks.some(subtask => 
                    subtask.name === 'Introduction' || subtask.name === 'Agile Workflow'
                );
                
                if (hasOldStructure) {
                    // Replace with new detailed structure (weeks 1-6)
                    oldTasks[chapter3Index] = {
                        name: 'Chapter 3 - Analysis and Design',
                        start: 1,
                        end: 5,
                        status: 'ongoing',
                        subtasks: [
                            { name: '🔹 Phase 1 – Methodology Finalisation', start: 1, end: 1, status: 'done' },
                            { name: 'Select development methodology (Agile justification)', start: 1, end: 1, status: 'done' },
                            { name: 'Justify why not Waterfall', start: 1, end: 1, status: 'done' },
                            { name: 'Define iteration cycles', start: 1, end: 1, status: 'done' },
                            { name: 'Define evaluation strategy', start: 1, end: 1, status: 'done' },
                            { name: 'Align methodology with research objectives', start: 1, end: 1, status: 'done' },
                            { name: 'Methodology Section Approved', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 2 – Requirements Engineering', start: 1, end: 2, status: 'done' },
                            { name: 'Identify stakeholders', start: 1, end: 1, status: 'done' },
                            { name: 'Define system actors', start: 1, end: 1, status: 'done' },
                            { name: 'Define system boundaries', start: 1, end: 1, status: 'done' },
                            { name: 'Write high-level functional requirements', start: 1, end: 2, status: 'done' },
                            { name: 'Write detailed functional requirements', start: 2, end: 2, status: 'done' },
                            { name: 'Write non-functional requirements', start: 2, end: 2, status: 'done' },
                            { name: 'Performance', start: 2, end: 2, status: 'done' },
                            { name: 'Security', start: 2, end: 2, status: 'done' },
                            { name: 'Scalability', start: 2, end: 2, status: 'done' },
                            { name: 'Usability', start: 2, end: 2, status: 'done' },
                            { name: 'Compatibility', start: 2, end: 2, status: 'done' },
                            { name: 'Prioritise requirements (High/Medium/Low)', start: 2, end: 2, status: 'done' },
                            { name: 'Requirements Table Finalised', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 3 – System Architecture Design', start: 2, end: 3, status: 'ongoing' },
                            { name: 'Define frontend architecture', start: 2, end: 3, status: 'ongoing' },
                            { name: 'Define backend architecture', start: 2, end: 3, status: 'ongoing' },
                            { name: 'Define AR integration flow', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Define recommender pipeline', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Define database structure', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Define API communication flow', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Create system architecture diagram', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Validate architecture consistency', start: 3, end: 3, status: 'ongoing' },
                            { name: 'System Architecture Diagram Approved', start: 3, end: 3, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 4 – UML Modelling', start: 3, end: 4, status: 'ongoing' },
                            { name: '🔹 Use Case Diagram', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Identify actors', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Define shared vs specific use cases', start: 3, end: 3, status: 'ongoing' },
                            { name: 'Finalise diagram', start: 3, end: 3, status: 'ongoing' },
                            { name: '🔹 Sequence Diagrams', start: 3, end: 4, status: 'ongoing' },
                            { name: 'Registration', start: 3, end: 4, status: 'ongoing' },
                            { name: 'Login', start: 3, end: 4, status: 'ongoing' },
                            { name: 'Add to cart', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Checkout', start: 4, end: 4, status: 'ongoing' },
                            { name: 'AR preview', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Recommendation request', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Scene navigation', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Chatbot interaction', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Admin upload (if applicable)', start: 4, end: 4, status: 'ongoing' },
                            { name: '🔹 Activity Diagram', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Purchase flow', start: 4, end: 4, status: 'ongoing' },
                            { name: 'User navigation flow', start: 4, end: 4, status: 'ongoing' },
                            { name: 'All UML Diagrams Completed', start: 4, end: 4, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 5 – Database Design', start: 4, end: 5, status: 'ongoing' },
                            { name: 'Identify entities', start: 4, end: 4, status: 'ongoing' },
                            { name: 'Define primary keys', start: 4, end: 5, status: 'ongoing' },
                            { name: 'Define foreign keys', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define relationships', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define constraints', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Create ER diagram', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Normalisation review', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Data integrity validation', start: 5, end: 5, status: 'ongoing' },
                            { name: 'ER Diagram Approved', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 6 – Wireframes & UI Design', start: 5, end: 5, status: 'ongoing' },
                            { name: '🔹 Low-Fidelity', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Landing page', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Login/Register modal', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Product info modal', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Cart modal', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Chatbot modal', start: 5, end: 5, status: 'ongoing' },
                            { name: 'AR modal', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Navigation overlay', start: 5, end: 5, status: 'ongoing' },
                            { name: '🔹 High-Fidelity', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Screenshot capture', start: 5, end: 5, status: 'ongoing' },
                            { name: 'UI consistency check', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Dark/light mode validation', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Accessibility check', start: 5, end: 5, status: 'ongoing' },
                            { name: 'UI Design Finalised', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 7 – Evaluation Planning', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define usability metrics', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define performance metrics', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define testing strategy', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define evaluation scenarios', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Define success criteria', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Align with Chapter 4 implementation plan', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Evaluation Framework Finalised', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' },
                            { name: '🔹 Phase 8 – Academic Refinement', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Cross-reference Chapter 2 gaps', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Ensure traceability (Req → Design)', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Insert figure captions', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Number diagrams correctly', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Table of figures update', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Supervisor feedback', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Final proofreading', start: 5, end: 5, status: 'ongoing' },
                            { name: 'Chapter 3 Completed', start: 5, end: 5, status: 'ongoing', milestone: true, milestoneClass: 'report' }
                        ]
                    };
                    needsSave = true;
                }
            }
            
            // Update all tasks with getDefaultReportData to ensure consistency
            data[reportIndex].tasks = getDefaultReportData();
            
            // Move Report section to be after High-Level Research if it exists
            if (researchIndex !== -1 && reportIndex !== researchIndex + 1) {
                const reportSection = data.splice(reportIndex, 1)[0];
                const insertIndex = researchIndex < reportIndex ? researchIndex + 1 : researchIndex + 1;
                data.splice(insertIndex, 0, reportSection);
                needsSave = true;
            }
        } else {
            // Add Report section after High-Level Research
            const insertIndex = researchIndex !== -1 ? researchIndex + 1 : data.length;
            data.splice(insertIndex, 0, {
                section: 'Report',
                sectionClass: 'report',
                icon: '📄',
                tasks: getDefaultReportData()
            });
            needsSave = true;
        }
        
        // Remove unwanted sections (Frontend - 3D Models, Frontend - 3D Website Deployment, Villa, Backend)
        const sectionsToRemove = ['frontend-models', 'frontend-deploy', 'villa', 'backend'];
        const originalLength = data.length;
        data = data.filter(section => {
            // Make sure section has sectionClass property before checking
            if (!section || !section.sectionClass) return true; // Keep sections without sectionClass
            return !sectionsToRemove.includes(section.sectionClass);
        });
        if (data.length !== originalLength) {
            needsSave = true;
        }
        
        // Save updated data
        if (needsSave) {
            localStorage.setItem('projectData', JSON.stringify(data));
        }
        return data;
    }
    return [
        {
            section: 'Title Finalisation',
            sectionClass: 'title-finalisation',
            icon: '📋',
            tasks: [
                { name: 'Topic Brainstorming', start: 0, end: 0, status: 'done' },
                { name: 'Preliminary Literature Search', start: 0, end: 0, status: 'done' },
                { name: 'Research Gap Identification', start: 0, end: 0, status: 'done' },
                { name: 'Drafting Alternative Titles', start: 0, end: 0, status: 'done' },
                { name: 'Feasibility & Scope Analysis', start: 0, end: 0, status: 'done' },
                { name: 'Proposal Preparation', start: 0, end: 0, status: 'done' },
                { name: 'Proposal Submission', start: 0, end: 0, status: 'done', milestone: true, milestoneClass: 'title-finalisation' },
                { name: 'Supervisor Meeting 1', start: 1, end: 1, status: 'done' },
                { name: 'Title Revision', start: 1, end: 1, status: 'done' },
                { name: 'Title Officially Approved', start: 1, end: 1, status: 'done', milestone: true, milestoneClass: 'title-finalisation' }
            ]
        },
        {
            section: 'High-Level Research & Technical Investigation',
            sectionClass: 'research-investigation',
            icon: '🔬',
            tasks: [
                { name: 'Broad Literature Exploration (Immersive E-commerce)', start: 1, end: 1, status: 'done' },
                { name: 'Investigation of Web-Based 3D Frameworks', start: 1, end: 1, status: 'done' },
                { name: 'Evaluation of Babylon.js for Real-Time Rendering', start: 1, end: 1, status: 'done' },
                { name: 'Exploration of React for Frontend Architecture', start: 1, end: 2, status: 'done' },
                { name: 'Research on Progressive Web Application Implementation', start: 1, end: 2, status: 'done' },
                { name: 'Investigation of Web-Based AR Integration Methods', start: 1, end: 2, status: 'done' },
                { name: 'Evaluation of Blender for 3D Asset Development', start: 2, end: 2, status: 'done' },
                { name: 'Research on Backend Framework Options (Node.js / Express)', start: 2, end: 2, status: 'done' },
                { name: 'Investigation of MongoDB for Data Persistence', start: 2, end: 2, status: 'done' },
                { name: 'Exploration of Unsupervised Learning Approaches for Recommendations', start: 2, end: 2, status: 'done' },
                { name: 'Similarity Search and Embedding Techniques Study', start: 2, end: 2, status: 'done' },
                { name: 'Technology Stack Comparison and Selection', start: 2, end: 2, status: 'done' },
                { name: 'Technology Stack Finalised', start: 2, end: 2, status: 'done', milestone: true, milestoneClass: 'research-investigation' }
            ]
        },
        {
            section: 'Report',
            sectionClass: 'report',
            icon: '📄',
            tasks: getDefaultReportData()
        },
    ];
}

// Get default chapters 4-7 data (weeks 6-12)
function getDefaultChaptersData() {
    return [
        {
            section: 'CHAPTER 4 – IMPLEMENTATION',
            sectionClass: 'chapters-implementation',
            icon: '🟦',
            tasks: [
                { name: '🔸 4.1 Implementation Planning', start: 6, end: 6, status: 'upcoming', subtasks: [
                    { name: 'Review system architecture', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Align implementation with methodology', start: 6, end: 6, status: 'upcoming' },
                    { name: 'Define implementation structure', start: 6, end: 6, status: 'upcoming' }
                ]},
                { name: '🔸 4.2 Frontend Implementation', start: 6, end: 7, status: 'upcoming', subtasks: [
                    { name: 'React project setup documentation', start: 6, end: 6, status: 'upcoming' },
                    { name: '3D environment integration (Babylon.js)', start: 6, end: 7, status: 'upcoming' },
                    { name: 'UI component implementation', start: 6, end: 7, status: 'upcoming' },
                    { name: 'AR preview integration', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Navigation system implementation', start: 7, end: 7, status: 'upcoming' }
                ]},
                { name: '🔸 4.3 Backend Implementation', start: 7, end: 8, status: 'upcoming', subtasks: [
                    { name: 'Express server setup documentation', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Database schema implementation', start: 7, end: 7, status: 'upcoming' },
                    { name: 'API route implementation', start: 7, end: 8, status: 'upcoming' },
                    { name: 'Authentication system implementation', start: 7, end: 8, status: 'upcoming' },
                    { name: 'Cart & checkout logic implementation', start: 8, end: 8, status: 'upcoming' }
                ]},
                { name: '🔸 4.4 Recommendation System Implementation', start: 8, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Embedding model integration', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Similarity search implementation', start: 8, end: 9, status: 'upcoming' },
                    { name: 'Vector database setup', start: 8, end: 9, status: 'upcoming' },
                    { name: 'Recommendation API integration', start: 9, end: 9, status: 'upcoming' }
                ]},
                { name: '🔸 4.5 AI Assistant / RAG Integration', start: 9, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Chatbot API implementation', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Intent classification logic', start: 9, end: 10, status: 'upcoming' },
                    { name: 'Retrieval pipeline integration', start: 10, end: 10, status: 'upcoming' },
                    { name: 'LLM response formatting', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🔸 4.6 Progressive Web Application (PWA) Features', start: 10, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Service worker setup', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Offline caching implementation', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Install prompt configuration', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🔸 4.7 Implementation Challenges', start: 10, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Technical obstacles documentation', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Performance issues encountered', start: 10, end: 11, status: 'upcoming' },
                    { name: 'Architectural adjustments made', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Improvements from initial design', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 4.8 Chapter 4 Finalisation', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Code snippet selection', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Diagram integration', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Section refinement and proofreading', start: 11, end: 11, status: 'upcoming' }
                ]}
            ]
        },
        {
            section: 'CHAPTER 5 – TESTING',
            sectionClass: 'chapters-testing',
            icon: '🟩',
            tasks: [
                { name: '🔸 5.1 Testing Strategy Design', start: 7, end: 8, status: 'upcoming', subtasks: [
                    { name: 'Define testing approach', start: 7, end: 7, status: 'upcoming' },
                    { name: 'Select testing tools', start: 7, end: 8, status: 'upcoming' },
                    { name: 'Define test coverage criteria', start: 8, end: 8, status: 'upcoming' }
                ]},
                { name: '🔸 5.2 Unit Testing', start: 8, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Cart calculation validation', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Price normalisation testing', start: 8, end: 9, status: 'upcoming' },
                    { name: 'Utility function testing', start: 9, end: 9, status: 'upcoming' }
                ]},
                { name: '🔸 5.3 Backend API Testing', start: 9, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Authentication API testing', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Cart API testing', start: 9, end: 10, status: 'upcoming' },
                    { name: 'Recommendation API testing', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🔸 5.4 Integration Testing', start: 10, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Authentication flow testing', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Purchase workflow testing', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Recommendation integration testing', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🔸 5.5 Component Testing', start: 10, end: 11, status: 'upcoming', subtasks: [
                    { name: 'React component testing', start: 10, end: 10, status: 'upcoming' },
                    { name: 'UI state validation', start: 10, end: 11, status: 'upcoming' },
                    { name: 'Error handling scenarios', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 5.6 End-to-End (E2E) Testing', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'New user full workflow validation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Returning user scenario', start: 11, end: 11, status: 'upcoming' },
                    { name: 'AR preview validation', start: 11, end: 11, status: 'upcoming' },
                    { name: '3D navigation testing', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 5.7 Performance Testing', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Loading performance analysis', start: 11, end: 11, status: 'upcoming' },
                    { name: 'FPS measurement in 3D scenes', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Memory usage monitoring', start: 11, end: 11, status: 'upcoming' },
                    { name: 'API latency measurement', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 5.8 Accessibility Testing', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'ARIA compliance review', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Keyboard navigation testing', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 5.9 Security Testing', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Authentication validation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Route protection testing', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Input validation checks', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 5.10 Testing Results Analysis', start: 11, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Tabular results presentation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Failure case discussion', start: 11, end: 12, status: 'upcoming' },
                    { name: 'Identified system limitations', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🔸 5.11 Chapter 5 Finalisation', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Test case table formatting', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Screenshot integration', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Refinement and proofreading', start: 12, end: 12, status: 'upcoming' }
                ]}
            ]
        },
        {
            section: 'CHAPTER 6 – EVALUATION',
            sectionClass: 'chapters-evaluation',
            icon: '🟨',
            tasks: [
                { name: '🔸 6.1 Evaluation Framework Definition', start: 8, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Define evaluation objectives', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Align evaluation with research questions', start: 8, end: 9, status: 'upcoming' }
                ]},
                { name: '🔸 6.2 Similarity Search Evaluation', start: 9, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Dataset preparation', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Category similarity analysis', start: 9, end: 10, status: 'upcoming' },
                    { name: 'k-NN validation', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Embedding space visualization', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🔸 6.3 System Performance Evaluation', start: 10, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Compare measured results with literature', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Interpret key performance metrics', start: 10, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 6.4 Methodology Evaluation', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Strengths of Agile approach', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Limitations encountered', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Alignment with literature review', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 6.5 Critical Reflection', start: 11, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Overall system effectiveness', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Design trade-offs', start: 11, end: 12, status: 'upcoming' },
                    { name: 'Recommendations for improvement', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🔸 6.6 Chapter 6 Finalisation', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Visual result formatting', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Graph refinement', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Academic tone refinement', start: 12, end: 12, status: 'upcoming' }
                ]}
            ]
        },
        {
            section: 'CHAPTER 7 – CONCLUSION',
            sectionClass: 'chapters-conclusion',
            icon: '🟥',
            tasks: [
                { name: '🔸 7.1 Summary of Research Objectives', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Restate project aim', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Revisit research questions', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🔸 7.2 Summary of Contributions', start: 11, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Technical contributions', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Practical contributions', start: 11, end: 12, status: 'upcoming' },
                    { name: 'Academic contributions', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🔸 7.3 Limitations', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Technical constraints', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Dataset limitations', start: 12, end: 12, status: 'upcoming' },
                    { name: 'System scope limitations', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🔸 7.4 Future Work', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'System expansion possibilities', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Performance improvements', start: 12, end: 12, status: 'upcoming' },
                    { name: 'AI model enhancements', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Commercial scalability potential', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🔸 7.5 Final Editing & Proofreading', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Consistency review', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Harvard referencing check', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Formatting compliance check', start: 12, end: 12, status: 'upcoming' }
                ]}
            ]
        }
    ];
}

// Get default viva presentation data (weeks 8-12)
function getDefaultVivaData() {
    return [
        {
            section: '🎓 Viva Preparation Phase',
            sectionClass: 'viva-preparation',
            icon: '🎓',
            tasks: [
                { name: '🟣 Viva Planning & Structure', start: 8, end: 8, status: 'upcoming', subtasks: [
                    { name: 'Define viva presentation objectives', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Map dissertation chapters to slide structure', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Determine presentation time allocation', start: 8, end: 8, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 1 – Cover Slide Preparation', start: 8, end: 8, status: 'upcoming', subtasks: [
                    { name: 'Finalise project title formatting', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Add student details & supervisor name', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Apply consistent design theme', start: 8, end: 8, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 2 – Background', start: 8, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Summarise research context', start: 8, end: 8, status: 'upcoming' },
                    { name: 'Extract key statistics from literature', start: 8, end: 9, status: 'upcoming' },
                    { name: 'Condense motivation into 2–3 clear points', start: 9, end: 9, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 3 – Problem Description', start: 9, end: 9, status: 'upcoming', subtasks: [
                    { name: 'Define core research problem', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Highlight identified gap', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Align problem with research questions', start: 9, end: 9, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 4 – Existing Solutions / Research', start: 9, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Create comparative summary table', start: 9, end: 9, status: 'upcoming' },
                    { name: 'Select key systems for comparison', start: 9, end: 10, status: 'upcoming' },
                    { name: 'Highlight limitations of existing approaches', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 5 – Proposed Solution / Analysis', start: 10, end: 10, status: 'upcoming', subtasks: [
                    { name: 'Prepare system architecture slide', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Prepare AI pipeline diagram', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Prepare 3D + AR workflow slide', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Select key feature screenshots', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Simplify explanation for clarity', start: 10, end: 10, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 6 – Evaluation / Results', start: 10, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Select key testing metrics', start: 10, end: 10, status: 'upcoming' },
                    { name: 'Prepare performance comparison visuals', start: 10, end: 11, status: 'upcoming' },
                    { name: 'Summarise similarity search evaluation', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Highlight most significant findings', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 7 – Conclusion', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Summarise contributions', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Link back to research objectives', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Prepare key takeaway statement', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🟣 Slide 8 – References', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Extract cited works used in slides', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Ensure Harvard formatting', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Format reference slide for readability', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🟣 Demonstration Preparation', start: 11, end: 11, status: 'upcoming', subtasks: [
                    { name: 'Define live demo flow', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test authentication workflow', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test recommendation workflow', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Test AR preview on mobile', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Prepare fallback demo recording', start: 11, end: 11, status: 'upcoming' }
                ]},
                { name: '🟣 Viva Defence Preparation', start: 11, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Anticipate likely examiner questions', start: 11, end: 11, status: 'upcoming' },
                    { name: 'Prepare answers for methodology choice', start: 11, end: 12, status: 'upcoming' },
                    { name: 'Prepare justification for technology stack', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Prepare explanation of limitations', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Prepare scalability discussion', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '🟣 Rehearsal & Refinement', start: 12, end: 12, status: 'upcoming', subtasks: [
                    { name: 'Rehearsal 1 (timed run)', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Adjust slide timing', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Rehearsal 2 (clarity focus)', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Final slide polish', start: 12, end: 12, status: 'upcoming' },
                    { name: 'Export backup copies', start: 12, end: 12, status: 'upcoming' }
                ]},
                { name: '⭐ Milestone: Viva Presentation Ready', start: 12, end: 12, status: 'upcoming', milestone: true, milestoneClass: 'viva-preparation' }
            ]
        }
    ];
}

// Load project data based on chart type
function loadProjectDataByType(chartType) {
    if (chartType === 'artefact') {
        const saved = localStorage.getItem('artefactData');
        if (saved) {
            return JSON.parse(saved);
        }
        return getDefaultArtefactData();
    } else if (chartType === 'chapters') {
        const saved = localStorage.getItem('chaptersData');
        if (saved) {
            return JSON.parse(saved);
        }
        return getDefaultChaptersData();
    } else if (chartType === 'viva') {
        const saved = localStorage.getItem('vivaData');
        if (saved) {
            return JSON.parse(saved);
        }
        return getDefaultVivaData();
    } else {
        return loadProjectData();
    }
}

let projectData = loadProjectDataByType(currentChartType);

// Save project data to localStorage
function saveProjectData() {
    if (currentChartType === 'artefact') {
        localStorage.setItem('artefactData', JSON.stringify(projectData));
    } else if (currentChartType === 'chapters') {
        localStorage.setItem('chaptersData', JSON.stringify(projectData));
    } else if (currentChartType === 'viva') {
        localStorage.setItem('vivaData', JSON.stringify(projectData));
    } else {
        localStorage.setItem('projectData', JSON.stringify(projectData));
    }
    localStorage.setItem('currentWeek', CURRENT_WEEK.toString());
    localStorage.setItem('currentChartType', currentChartType);
}

// Calculate date for a given week
function getWeekDate(weekNumber) {
    const date = new Date(WEEK_1_START);
    date.setDate(date.getDate() + (weekNumber - 1) * 7);
    return date;
}

// Format date as "MMM DD"
function formatDate(date) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
}

// Determine status based on current week
function determineStatus(task, currentWeek) {
    // If task ends at or before current week, it should be done (override any hardcoded status)
    if (task.end <= currentWeek) {
        return 'done';
    }
    
    // If task has explicit status, use it (for future tasks)
    if (task.status) return task.status;
    
    // Task is ongoing if it spans the current week
    if (task.start <= currentWeek && task.end >= currentWeek) {
        return 'ongoing';
    } else {
        return 'upcoming';
    }
}

// Create week headers
function createWeekHeaders(maxWeek = 12, showProposalPhase = true) {
    const weeksContainer = document.getElementById('weeksContainer');
    weeksContainer.innerHTML = '';
    
    // Add Proposal Phase column only for Report chart
    if (showProposalPhase) {
        const proposalHeader = document.createElement('div');
        proposalHeader.className = 'flex-1 min-w-[140px] text-center px-4 py-3 border-l-2 border-slate-600/60 relative bg-slate-800/20';
        
        const proposalDiv = document.createElement('div');
        proposalDiv.className = 'flex flex-col items-center gap-1';
        
        const proposalLabel = document.createElement('div');
        proposalLabel.className = 'text-xs font-semibold uppercase tracking-wider text-slate-400';
        proposalLabel.textContent = 'Phase';
        
        const proposalTitle = document.createElement('div');
        proposalTitle.className = 'font-bold text-xl mb-1 text-slate-200';
        proposalTitle.textContent = 'Proposal';
        
        const proposalDate = document.createElement('div');
        proposalDate.className = 'text-xs font-medium mt-1 px-2 py-0.5 text-slate-400';
        proposalDate.textContent = 'December';
        
        proposalDiv.appendChild(proposalLabel);
        proposalDiv.appendChild(proposalTitle);
        proposalDiv.appendChild(proposalDate);
        proposalHeader.appendChild(proposalDiv);
        weeksContainer.appendChild(proposalHeader);
    }
    
    for (let week = 1; week <= maxWeek; week++) {
        const weekHeader = document.createElement('div');
        const isCurrentWeek = week === CURRENT_WEEK;
        weekHeader.className = `flex-1 min-w-[140px] text-center px-4 py-3 border-l-2 border-slate-600/60 relative ${isCurrentWeek ? 'bg-emerald-900/20 border-l-emerald-500/80' : 'bg-slate-800/10'}`;
        
        const weekDiv = document.createElement('div');
        weekDiv.className = 'flex flex-col items-center gap-0.5';
        
        const weekNumber = document.createElement('div');
        weekNumber.className = `font-bold text-base sm:text-lg md:text-xl mb-0.5 ${isCurrentWeek ? 'text-emerald-300' : 'text-slate-300'}`;
        weekNumber.textContent = week;
        
        const weekLabel = document.createElement('div');
        weekLabel.className = `text-[10px] sm:text-xs font-semibold uppercase tracking-wide ${isCurrentWeek ? 'text-emerald-200' : 'text-slate-400'}`;
        weekLabel.textContent = 'Week';
        
        const weekDate = document.createElement('div');
        weekDate.className = `text-[9px] sm:text-xs font-medium mt-1 px-1 sm:px-1.5 py-0.5 ${isCurrentWeek ? 'text-emerald-100 bg-emerald-900/30' : 'text-slate-400'}`;
        const startDate = getWeekDate(week);
        weekDate.textContent = formatDate(startDate);
        
        weekDiv.appendChild(weekLabel);
        weekDiv.appendChild(weekNumber);
        weekDiv.appendChild(weekDate);
        weekHeader.appendChild(weekDiv);
        weeksContainer.appendChild(weekHeader);
    }
}

// Calculate bar position and width
function calculateBarPosition(task, weekWidth) {
    const startWeek = task.start;
    const endWeek = task.end;
    const showProposalPhase = currentChartType === 'report';
    
    // Handle Proposal Phase (week 0) - only for Report chart
    if (startWeek === 0 && endWeek === 0 && showProposalPhase) {
        return { left: 0, width: weekWidth };
    }
    
    const duration = endWeek - startWeek + 1;
    // Add Proposal Phase column width if it exists
    const proposalOffset = showProposalPhase ? weekWidth : 0;
    const left = (startWeek - 1) * weekWidth + proposalOffset;
    const width = duration * weekWidth;
    
    return { left, width };
}

// Create split task bar for ongoing tasks (green before current week, blue after)
function createSplitTaskBar(task, weekWidth, currentWeek) {
    const startWeek = task.start;
    const endWeek = task.end;
    const showProposalPhase = currentChartType === 'report';
    
    // Handle Proposal Phase (week 0) - only for Report chart
    if (startWeek === 0 && endWeek === 0 && showProposalPhase) {
        return {
            left: 0,
            segments: [{ width: weekWidth, status: 'done', left: 0 }]
        };
    }
    
    // Calculate proposal offset
    const proposalOffset = showProposalPhase ? weekWidth : 0;
    
    // If task spans across current week
    if (startWeek < currentWeek && endWeek >= currentWeek) {
        const doneWidth = (currentWeek - startWeek) * weekWidth;
        const ongoingWidth = (endWeek - currentWeek + 1) * weekWidth;
        const left = (startWeek - 1) * weekWidth + proposalOffset;
        
        return {
            left,
            segments: [
                { width: doneWidth, status: 'done' },
                { width: ongoingWidth, status: 'ongoing', left: left + doneWidth }
            ]
        };
    }
    
    // Regular single bar
    const duration = endWeek - startWeek + 1;
    const left = (startWeek - 1) * weekWidth + proposalOffset;
    const width = duration * weekWidth;
    const status = determineStatus(task, currentWeek);
    
    return {
        left,
        segments: [{ width, status, left }]
    };
}

// Create task row
function createTaskRow(task, sectionClass, isSubtask = false) {
    const row = document.createElement('div');
    const isSupervisorMeeting = (task.name === 'Supervisor Meeting 1' && sectionClass === 'title-finalisation') || 
                                 (task.name === 'Supervisor Meeting 2' && sectionClass === 'report') ||
                                 (task.name === 'Supervisor Meeting 3' && sectionClass === 'report');
    const isSectionHeader = task.name.startsWith('🔸') || task.name.startsWith('🔹') || task.name.startsWith('🔴') || task.name.startsWith('🟣');
    const isDiamondSection = task.name.startsWith('🔹');
    const isRedSection = task.name.startsWith('🔴');
    const isPurpleSection = task.name.startsWith('🟣');
    const isChapter = task.name.startsWith('Chapter') && !isSubtask;
    const rowClass = isChapter
        ? 'flex items-center min-h-[56px] mb-3 task-row px-6 py-3 border-l-4 border-cyan-500/70 bg-cyan-900/20 border-t border-b border-cyan-800/40 shadow-lg'
        : isSupervisorMeeting 
        ? 'flex items-center min-h-[52px] mb-2 task-row px-4 py-2 border-l-2 border-purple-500/50 bg-slate-800/30'
        : isRedSection
        ? 'flex items-center min-h-[48px] mb-2 task-row px-4 py-2 border-l-2 border-red-500/50 bg-red-900/20 border-t border-b border-red-800/30'
        : isSectionHeader && isDiamondSection
        ? 'flex items-center min-h-[48px] mb-2 task-row px-4 py-2 border-l-2 border-orange-500/50 bg-orange-900/20 border-t border-b border-orange-800/30'
        : isSectionHeader && isPurpleSection
        ? 'flex items-center min-h-[48px] mb-2 task-row px-4 py-2 border-l-2 border-purple-500/50 bg-purple-900/20 border-t border-b border-purple-800/30'
        : isSectionHeader
        ? 'flex items-center min-h-[48px] mb-2 task-row px-4 py-2 border-l-2 border-amber-500/50 bg-amber-900/20 border-t border-b border-amber-800/30'
        : 'flex items-center min-h-[44px] mb-1 task-row px-3 py-1.5 hover:bg-slate-800/20';
    row.className = rowClass;
    row.dataset.taskName = task.name;
    row.dataset.startWeek = task.start;
    row.dataset.endWeek = task.end;
    row.dataset.isMilestone = task.milestone ? 'true' : 'false';
    row.dataset.taskStatus = task.status || '';
    
    // Task label container
    const taskLabelContainer = document.createElement('div');
    taskLabelContainer.className = `w-48 sm:w-64 md:w-80 min-w-48 sm:min-w-64 md:min-w-80 px-2 sm:px-3 md:px-4 py-2 text-xs sm:text-sm flex items-center justify-between ${isSubtask ? 'pl-6 sm:pl-8 md:pl-12 text-xs' : ''}`;
    
    const taskLabel = document.createElement('div');
    let labelClass = '';
    if (isChapter) {
        labelClass = 'flex items-center gap-3 flex-1 font-bold text-lg sm:text-xl text-cyan-200';
    } else if (isSupervisorMeeting) {
        labelClass = 'flex items-center gap-2 flex-1 font-semibold text-base text-purple-300';
    } else if (isRedSection) {
        labelClass = `flex items-center gap-2 flex-1 font-semibold ${isSubtask ? 'text-red-300 text-sm' : 'text-red-200 text-base'}`;
    } else if (isSectionHeader && isDiamondSection) {
        labelClass = `flex items-center gap-2 flex-1 font-semibold ${isSubtask ? 'text-orange-300 text-sm' : 'text-orange-200 text-base'}`;
    } else if (isSectionHeader && isPurpleSection) {
        labelClass = `flex items-center gap-2 flex-1 font-semibold ${isSubtask ? 'text-purple-300 text-sm' : 'text-purple-200 text-base'}`;
    } else if (isSectionHeader) {
        labelClass = `flex items-center gap-2 flex-1 font-semibold ${isSubtask ? 'text-amber-300 text-sm' : 'text-amber-200 text-base'}`;
    } else {
        labelClass = `flex items-center gap-2 flex-1 font-medium ${isSubtask ? 'text-slate-300 text-xs' : 'text-white text-sm'}`;
    }
    taskLabel.className = labelClass;
    
    if (isChapter) {
        // Add chevron for collapsible chapters
        const chapterId = `chapter-${task.name.match(/Chapter\s+(\d+)/)?.[1] || 'unknown'}`;
        const isChapterCollapsed = collapsedSections[chapterId] === true;
        const chevron = document.createElement('span');
        chevron.className = `section-chevron ${isChapterCollapsed ? '' : 'expanded'}`;
        chevron.textContent = '▶';
        chevron.style.marginRight = '8px';
        chevron.style.fontSize = '0.875rem';
        chevron.style.color = 'rgba(148, 163, 184, 0.8)';
        
        const chapterContent = document.createElement('span');
        chapterContent.innerHTML = '<span class="text-cyan-400 text-2xl mr-2">📖</span><span class="text-cyan-200 font-bold">' + task.name + '</span>';
        
        taskLabel.appendChild(chevron);
        taskLabel.appendChild(chapterContent);
        
        // Make chapter row clickable
        row.style.cursor = 'pointer';
        row.dataset.chapterId = chapterId;
        row.addEventListener('click', (e) => {
            // Don't toggle if clicking on edit/delete buttons
            if (e.target.closest('.task-actions')) return;
            toggleChapter(chapterId);
        });
    } else if (isRedSection) {
        taskLabel.innerHTML = '<span class="text-red-400 text-lg mr-1.5">🔴</span><span class="text-red-200 font-semibold">' + task.name.replace('🔴', '') + '</span>';
    } else if (isSectionHeader && isDiamondSection) {
        // Add chevron for collapsible orange sections (🔹) - check this BEFORE isSubtask
        const sectionHeaderId = `section-header-${sectionClass}-${task.name}`;
        const isSectionHeaderCollapsed = collapsedSections[sectionHeaderId] === true;
        const chevron = document.createElement('span');
        chevron.className = `section-chevron ${isSectionHeaderCollapsed ? '' : 'expanded'}`;
        chevron.textContent = '▶';
        chevron.style.marginRight = '8px';
        chevron.style.fontSize = '0.875rem';
        chevron.style.color = 'rgba(148, 163, 184, 0.8)';
        
        const sectionContent = document.createElement('span');
        const iconSize = isSubtask ? 'text-base' : 'text-lg';
        const textSize = isSubtask ? 'text-orange-300' : 'text-orange-200';
        sectionContent.innerHTML = `<span class="text-orange-400 ${iconSize} mr-1.5">🔹</span><span class="${textSize} font-semibold">` + task.name.replace('🔹', '') + '</span>';
        
        taskLabel.appendChild(chevron);
        taskLabel.appendChild(sectionContent);
        
        // Make section header row clickable
        row.style.cursor = 'pointer';
        row.dataset.sectionHeaderId = sectionHeaderId;
        row.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent event bubbling
            if (e.target.closest('.task-actions') || e.target.closest('button')) return;
            toggleSectionHeader(sectionHeaderId);
        });
    } else if (isSectionHeader) {
        // Add chevron for collapsible amber sections (🔸) - check this BEFORE isSubtask
        const sectionHeaderId = `section-header-${sectionClass}-${task.name}`;
        const isSectionHeaderCollapsed = collapsedSections[sectionHeaderId] === true;
        const chevron = document.createElement('span');
        chevron.className = `section-chevron ${isSectionHeaderCollapsed ? '' : 'expanded'}`;
        chevron.textContent = '▶';
        chevron.style.marginRight = '8px';
        chevron.style.fontSize = '0.875rem';
        chevron.style.color = 'rgba(148, 163, 184, 0.8)';
        
        const sectionContent = document.createElement('span');
        const iconSize = isSubtask ? 'text-base' : 'text-lg';
        const textSize = isSubtask ? 'text-amber-300' : 'text-amber-200';
        sectionContent.innerHTML = `<span class="text-amber-400 ${iconSize} mr-1.5">🔸</span><span class="${textSize} font-semibold">` + task.name.replace('🔸', '') + '</span>';
        
        taskLabel.appendChild(chevron);
        taskLabel.appendChild(sectionContent);
        
        // Make section header row clickable
        row.style.cursor = 'pointer';
        row.dataset.sectionHeaderId = sectionHeaderId;
        row.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent event bubbling
            if (e.target.closest('.task-actions') || e.target.closest('button')) return;
            toggleSectionHeader(sectionHeaderId);
        });
    } else if (isSubtask) {
        taskLabel.innerHTML = '<span class="text-slate-500 text-xs mr-1">└─</span><span class="text-white">' + task.name + '</span>';
    } else if (isSupervisorMeeting) {
        taskLabel.innerHTML = '<span class="text-base mr-1.5">💬</span><span class="text-purple-300 font-semibold">' + task.name + '</span>';
    } else {
        taskLabel.innerHTML = '<span class="text-slate-400 text-xs mr-1.5">•</span><span class="text-white">' + task.name + '</span>';
    }
    
    // Add edit/delete buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'flex gap-1 sm:gap-2 opacity-0 group-hover:opacity-100 transition-opacity';
    row.classList.add('group');
    
    const editBtn = document.createElement('button');
    editBtn.className = 'px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-semibold bg-blue-500/20 hover:bg-blue-500/40 rounded-lg text-blue-300 hover:text-blue-200 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105';
    editBtn.textContent = 'Edit';
    editBtn.onclick = (e) => {
        e.stopPropagation();
        const sectionIndex = parseInt(row.dataset.sectionIndex);
        const taskIndex = parseInt(row.dataset.taskIndex);
        openTaskModal(task, sectionClass, sectionIndex, taskIndex);
    };
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-semibold bg-red-500/20 hover:bg-red-500/40 rounded-lg text-red-300 hover:text-red-200 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = (e) => {
        e.stopPropagation();
        const sectionIndex = parseInt(row.dataset.sectionIndex);
        const taskIndex = parseInt(row.dataset.taskIndex);
        deleteTask(task, sectionClass, sectionIndex, taskIndex);
    };
    
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);
    taskLabelContainer.appendChild(taskLabel);
    taskLabelContainer.appendChild(actionsDiv);
    row.appendChild(taskLabelContainer);
    
    // Timeline row
    const timelineRow = document.createElement('div');
    timelineRow.className = 'flex-1 flex relative h-12';
    
    // Determine max week based on chart type
    const maxWeek = 12; // Both charts use 12 weeks
    const showProposalPhase = currentChartType === 'report';
    
    // Create Proposal Phase cell only for Report chart
    if (showProposalPhase) {
        const proposalCell = document.createElement('div');
        proposalCell.className = 'flex-1 min-w-[120px] border-l-2 border-slate-600/60 relative bg-slate-800/10';
        timelineRow.appendChild(proposalCell);
    }
    
    // Create week cells
    for (let week = 1; week <= maxWeek; week++) {
        const weekCell = document.createElement('div');
        const isCurrentWeek = week === CURRENT_WEEK;
        weekCell.className = `flex-1 min-w-[120px] border-l-2 border-slate-600/60 relative ${isCurrentWeek ? 'bg-emerald-900/20 border-l-emerald-500/80' : 'bg-slate-800/10'}`;
        
        // Current week line
        if (isCurrentWeek) {
            const line = document.createElement('div');
            line.className = 'absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-emerald-600 current-week-line z-5 rounded-r';
            weekCell.appendChild(line);
        }
        
        timelineRow.appendChild(weekCell);
    }
    
    // Add task bar(s)
    const firstWeekCell = timelineRow.querySelector('.min-w-\\[120px\\]');
    const weekWidth = firstWeekCell ? firstWeekCell.offsetWidth : 120;
    
    // Task bars and milestones will be created in positionTaskBars() after rendering
    // This prevents duplicate bars from being created
    
    // For section headers (🔸 or 🔹), add a visual indicator in the timeline area (no task bar)
    if (isSectionHeader && !task.milestone) {
        const sectionIndicator = document.createElement('div');
        const indicatorColor = isDiamondSection ? 'bg-orange-500/60' : 'bg-amber-500/60';
        sectionIndicator.className = `absolute left-0 top-0 bottom-0 w-1 ${indicatorColor} z-5`;
        timelineRow.appendChild(sectionIndicator);
    }
    
    row.appendChild(timelineRow);
    
    return row;
}

// Render Gantt chart
function renderGanttChart(data = null) {
    const ganttBody = document.getElementById('ganttBody');
    ganttBody.innerHTML = '';
    
    const dataToRender = data || projectData;
    
    // Debug: Check if data is loaded
    if (!dataToRender || !Array.isArray(dataToRender) || dataToRender.length === 0) {
        console.error('No data to render or invalid data structure:', dataToRender);
        ganttBody.innerHTML = '<div class="text-center p-8 text-slate-400">No data available. Please check console for errors.</div>';
        return;
    }
    
    console.log('Rendering Gantt chart with', dataToRender.length, 'sections');
    
    dataToRender.forEach((section, sectionIndex) => {
        // Ensure section has tasks array
        if (!section.tasks || !Array.isArray(section.tasks)) {
            console.warn('Section missing tasks array:', section);
            return;
        }
        
        console.log(`Rendering section ${sectionIndex}: ${section.section} with ${section.tasks.length} tasks`);
        // Section container
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'mb-6 pb-6 border-b border-slate-700/40 last:border-b-0';
        sectionDiv.dataset.sectionId = section.sectionClass;
        
        // Section header with chevron
        const sectionHeader = document.createElement('div');
        // Academic color scheme - subtle, professional variations
        const borderColors = {
            'title-finalisation': 'border-l-4 border-cyan-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'research-investigation': 'border-l-4 border-indigo-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'frontend-models': 'border-l-4 border-amber-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'frontend-deploy': 'border-l-4 border-blue-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'villa': 'border-l-4 border-orange-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'backend': 'border-l-4 border-violet-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'report': 'border-l-4 border-teal-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-foundation': 'border-l-4 border-emerald-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-ecommerce': 'border-l-4 border-blue-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-3d': 'border-l-4 border-purple-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-ar': 'border-l-4 border-pink-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-recommendation': 'border-l-4 border-indigo-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-chatbot': 'border-l-4 border-cyan-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-testing': 'border-l-4 border-yellow-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'artefact-deployment': 'border-l-4 border-green-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'chapters-implementation': 'border-l-4 border-blue-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'chapters-testing': 'border-l-4 border-green-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'chapters-evaluation': 'border-l-4 border-yellow-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'chapters-conclusion': 'border-l-4 border-red-500/60 bg-slate-800/40 border-t border-b border-slate-700/30',
            'viva-preparation': 'border-l-4 border-purple-500/60 bg-slate-800/40 border-t border-b border-slate-700/30'
        };
        
        const isCollapsed = collapsedSections[section.sectionClass] === true;
        sectionHeader.className = `text-xl font-bold mb-4 px-6 py-3 border-l-4 section-header uppercase tracking-wide ${borderColors[section.sectionClass] || 'border-l-slate-500 bg-slate-800/40 border-slate-700/30'} ${isCollapsed ? 'collapsed' : ''}`;
        
        // Chevron icon
        const chevron = document.createElement('span');
        chevron.className = `section-chevron ${isCollapsed ? '' : 'expanded'}`;
        chevron.textContent = '▶';
        
        // Debug: Log section state
        console.log(`Section: ${section.section}, collapsed: ${isCollapsed}, tasks: ${section.tasks ? section.tasks.length : 0}`);
        
        // Section title content
        const titleContent = document.createElement('span');
        titleContent.innerHTML = `<span class="text-xl mr-3 text-slate-400">${section.icon}</span><span class="text-slate-200">${section.section}</span>`;
        
        sectionHeader.appendChild(chevron);
        sectionHeader.appendChild(titleContent);
        
        // Toggle functionality
        sectionHeader.addEventListener('click', () => {
            toggleSection(section.sectionClass);
        });
        
        sectionDiv.appendChild(sectionHeader);
        
        // Section content wrapper (collapsible)
        const sectionContent = document.createElement('div');
        sectionContent.className = `section-content ${isCollapsed ? 'collapsed' : ''}`;
        sectionContent.dataset.sectionId = section.sectionClass;
        
        // Group tasks by section headers and chapters
        const groupedTasks = [];
        let currentGroup = null;
        
        section.tasks.forEach((task, taskIndex) => {
            const isSectionHeader = task.name.startsWith('🔸') || task.name.startsWith('🔹') || task.name.startsWith('🔴') || task.name.startsWith('🟣');
            const isChapter = task.name.startsWith('Chapter') && task.subtasks && task.subtasks.length > 0;
            
            if (isChapter || isSectionHeader) {
                // Start a new group
                if (currentGroup) {
                    groupedTasks.push(currentGroup);
                }
                currentGroup = {
                    header: task,
                    headerIndex: taskIndex,
                    tasks: []
                };
            } else if (currentGroup) {
                // Add to current group
                currentGroup.tasks.push({ task, taskIndex });
            } else {
                // Standalone task (not in a group)
                groupedTasks.push({
                    header: task,
                    headerIndex: taskIndex,
                    tasks: []
                });
            }
        });
        
        // Add the last group
        if (currentGroup) {
            groupedTasks.push(currentGroup);
        }
        
        // Render grouped tasks
        console.log(`Rendering ${groupedTasks.length} task groups for section: ${section.section}`);
        groupedTasks.forEach((group, groupIndex) => {
            const task = group.header;
            const taskIndex = group.headerIndex;
            const isSectionHeader = task.name.startsWith('🔸') || task.name.startsWith('🔹') || task.name.startsWith('🔴') || task.name.startsWith('🟣');
            const isChapter = task.name.startsWith('Chapter') && task.subtasks && task.subtasks.length > 0;
            
            console.log(`  Group ${groupIndex}: ${task.name}, isSectionHeader: ${isSectionHeader}, isChapter: ${isChapter}, subtasks: ${task.subtasks ? task.subtasks.length : 0}`);
            
            // Main task row
            const taskRow = createTaskRow(task, section.sectionClass);
            taskRow.dataset.sectionIndex = sectionIndex;
            taskRow.dataset.taskIndex = taskIndex;
            
            if (isChapter) {
                // For chapters, wrap subtasks in a collapsible container
                const chapterId = `chapter-${task.name.match(/Chapter\s+(\d+)/)?.[1] || 'unknown'}`;
                const isChapterCollapsed = collapsedSections[chapterId] === true;
                
                sectionContent.appendChild(taskRow);
                
                // Chapter subtasks container
                const chapterSubtasksContainer = document.createElement('div');
                chapterSubtasksContainer.className = `chapter-subtasks ${isChapterCollapsed ? 'collapsed' : ''}`;
                chapterSubtasksContainer.dataset.chapterId = chapterId;
                chapterSubtasksContainer.style.overflow = 'hidden';
                chapterSubtasksContainer.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
                chapterSubtasksContainer.style.maxHeight = isChapterCollapsed ? '0' : '10000px';
                chapterSubtasksContainer.style.opacity = isChapterCollapsed ? '0' : '1';
                
                if (task.subtasks) {
                    // Group chapter subtasks by section headers
                    const chapterGroupedTasks = [];
                    let currentChapterGroup = null;
                    
                    task.subtasks.forEach((subtask, subtaskIndex) => {
                        const isSubtaskSectionHeader = subtask.name.startsWith('🔸') || subtask.name.startsWith('🔹') || subtask.name.startsWith('🔴') || subtask.name.startsWith('🟣');
                        
                        if (isSubtaskSectionHeader) {
                            // Start a new group
                            if (currentChapterGroup) {
                                chapterGroupedTasks.push(currentChapterGroup);
                            }
                            currentChapterGroup = {
                                header: subtask,
                                headerIndex: subtaskIndex,
                                tasks: []
                            };
                        } else if (currentChapterGroup) {
                            // Add to current group
                            currentChapterGroup.tasks.push({ task: subtask, taskIndex: subtaskIndex });
                        } else {
                            // Standalone subtask
                            chapterGroupedTasks.push({
                                header: subtask,
                                headerIndex: subtaskIndex,
                                tasks: []
                            });
                        }
                    });
                    
                    // Add the last group
                    if (currentChapterGroup) {
                        chapterGroupedTasks.push(currentChapterGroup);
                    }
                    
                    // Render grouped chapter subtasks
                    chapterGroupedTasks.forEach(chapterGroup => {
                        const subtask = chapterGroup.header;
                        const subtaskIndex = chapterGroup.headerIndex;
                        const isSubtaskSectionHeader = subtask.name.startsWith('🔸') || subtask.name.startsWith('🔹') || subtask.name.startsWith('🔴') || subtask.name.startsWith('🟣');
                        
                        if (isSubtaskSectionHeader) {
                            // Section header - always create container, even if empty
                            const sectionHeaderId = `section-header-${section.sectionClass}-${subtask.name}`;
                            const isSectionHeaderCollapsed = collapsedSections[sectionHeaderId] === true;
                            
                            const subtaskRow = createTaskRow(subtask, section.sectionClass, true);
                            chapterSubtasksContainer.appendChild(subtaskRow);
                            
                            // Section header tasks container - always create it
                            const sectionHeaderTasksContainer = document.createElement('div');
                            sectionHeaderTasksContainer.className = `section-header-tasks ${isSectionHeaderCollapsed ? 'collapsed' : ''}`;
                            sectionHeaderTasksContainer.dataset.sectionHeaderId = sectionHeaderId;
                            sectionHeaderTasksContainer.style.overflow = 'hidden';
                            sectionHeaderTasksContainer.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
                            sectionHeaderTasksContainer.style.maxHeight = isSectionHeaderCollapsed ? '0' : '10000px';
                            sectionHeaderTasksContainer.style.opacity = isSectionHeaderCollapsed ? '0' : '1';
                            
                            // Add tasks that belong to this section header
                            if (chapterGroup.tasks && chapterGroup.tasks.length > 0) {
                                chapterGroup.tasks.forEach(({ task: groupTask }) => {
                                    const groupTaskRow = createTaskRow(groupTask, section.sectionClass, true);
                                    sectionHeaderTasksContainer.appendChild(groupTaskRow);
                                    
                                    // Add subtasks if any
                                    if (groupTask.subtasks) {
                                        groupTask.subtasks.forEach(nestedSubtask => {
                                            const nestedSubtaskRow = createTaskRow(nestedSubtask, section.sectionClass, true);
                                            sectionHeaderTasksContainer.appendChild(nestedSubtaskRow);
                                        });
                                    }
                                });
                            }
                            
                            // Also check if the section header itself has subtasks
                            if (subtask.subtasks) {
                                subtask.subtasks.forEach(nestedSubtask => {
                                    const nestedSubtaskRow = createTaskRow(nestedSubtask, section.sectionClass, true);
                                    sectionHeaderTasksContainer.appendChild(nestedSubtaskRow);
                                });
                            }
                            
                            chapterSubtasksContainer.appendChild(sectionHeaderTasksContainer);
                        } else {
                            // Regular subtask
                            const subtaskRow = createTaskRow(subtask, section.sectionClass, true);
                            chapterSubtasksContainer.appendChild(subtaskRow);
                        }
                    });
                }
                
                sectionContent.appendChild(chapterSubtasksContainer);
            } else if (isSectionHeader) {
                // For section headers, always create a collapsible container (even if empty)
                // Use the same ID format as in createTaskRow
                const sectionHeaderId = `section-header-${section.sectionClass}-${task.name}`;
                // Default to expanded (false) if not explicitly set to collapsed
                const isSectionHeaderCollapsed = collapsedSections[sectionHeaderId] === true;
                
                sectionContent.appendChild(taskRow);
                
                // Section header tasks container - always create it
                const sectionHeaderTasksContainer = document.createElement('div');
                sectionHeaderTasksContainer.className = `section-header-tasks ${isSectionHeaderCollapsed ? 'collapsed' : ''}`;
                sectionHeaderTasksContainer.dataset.sectionHeaderId = sectionHeaderId;
                sectionHeaderTasksContainer.style.overflow = 'hidden';
                sectionHeaderTasksContainer.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
                sectionHeaderTasksContainer.style.maxHeight = isSectionHeaderCollapsed ? '0' : '10000px';
                sectionHeaderTasksContainer.style.opacity = isSectionHeaderCollapsed ? '0' : '1';
                
                // Debug: Log section header rendering
                console.log(`Rendering section header: ${task.name}, collapsed: ${isSectionHeaderCollapsed}, subtasks: ${task.subtasks ? task.subtasks.length : 0}`);
                
                // Add tasks that belong to this section header
                if (group.tasks && group.tasks.length > 0) {
                    group.tasks.forEach(({ task: groupTask, taskIndex: groupTaskIndex }) => {
                        const groupTaskRow = createTaskRow(groupTask, section.sectionClass, true);
                        groupTaskRow.dataset.sectionIndex = sectionIndex;
                        groupTaskRow.dataset.taskIndex = groupTaskIndex;
                        sectionHeaderTasksContainer.appendChild(groupTaskRow);
                        
                        // Add subtasks if any
                        if (groupTask.subtasks) {
                            groupTask.subtasks.forEach(subtask => {
                                const subtaskRow = createTaskRow(subtask, section.sectionClass, true);
                                sectionHeaderTasksContainer.appendChild(subtaskRow);
                            });
                        }
                    });
                }
                
                // Also check if the section header itself has subtasks
                if (task.subtasks) {
                    task.subtasks.forEach(subtask => {
                        const subtaskRow = createTaskRow(subtask, section.sectionClass, true);
                        sectionHeaderTasksContainer.appendChild(subtaskRow);
                    });
                }
                
                sectionContent.appendChild(sectionHeaderTasksContainer);
            } else {
                // Regular task - append directly
                sectionContent.appendChild(taskRow);
                
                // Subtasks
                if (task.subtasks) {
                    task.subtasks.forEach(subtask => {
                        const subtaskRow = createTaskRow(subtask, section.sectionClass, true);
                        sectionContent.appendChild(subtaskRow);
                    });
                }
            }
        });
        
        sectionDiv.appendChild(sectionContent);
        ganttBody.appendChild(sectionDiv);
    });
    
    // Reposition bars after render
    setTimeout(positionTaskBars, 100);
    
    // Initialize collapse/expand buttons
    initCollapseExpandButtons();
}

// Toggle section collapse state
function toggleSection(sectionId) {
    collapsedSections[sectionId] = !collapsedSections[sectionId];
    saveCollapsedSections(collapsedSections);
    
    const sectionDiv = document.querySelector(`[data-section-id="${sectionId}"]`);
    if (!sectionDiv) return;
    
    const sectionHeader = sectionDiv.querySelector('.section-header');
    const sectionContent = sectionDiv.querySelector('.section-content');
    const chevron = sectionHeader.querySelector('.section-chevron');
    
    if (collapsedSections[sectionId]) {
        sectionHeader.classList.add('collapsed');
        sectionContent.classList.add('collapsed');
        chevron.classList.remove('expanded');
    } else {
        sectionHeader.classList.remove('collapsed');
        sectionContent.classList.remove('collapsed');
        chevron.classList.add('expanded');
    }
    
    // Reposition bars after animation
    setTimeout(() => {
        positionTaskBars();
    }, 400);
}

// Toggle chapter collapse state
function toggleChapter(chapterId) {
    collapsedSections[chapterId] = !collapsedSections[chapterId];
    saveCollapsedSections(collapsedSections);
    
    const chapterRow = document.querySelector(`[data-chapter-id="${chapterId}"]`);
    const chapterSubtasksContainer = document.querySelector(`.chapter-subtasks[data-chapter-id="${chapterId}"]`);
    
    if (!chapterRow || !chapterSubtasksContainer) return;
    
    const chevron = chapterRow.querySelector('.section-chevron');
    
    if (collapsedSections[chapterId]) {
        chapterSubtasksContainer.classList.add('collapsed');
        chapterSubtasksContainer.style.maxHeight = '0';
        chapterSubtasksContainer.style.opacity = '0';
        if (chevron) chevron.classList.remove('expanded');
    } else {
        chapterSubtasksContainer.classList.remove('collapsed');
        chapterSubtasksContainer.style.maxHeight = '10000px';
        chapterSubtasksContainer.style.opacity = '1';
        if (chevron) chevron.classList.add('expanded');
    }
    
    // Reposition bars after animation
    setTimeout(() => {
        positionTaskBars();
    }, 400);
}

// Toggle section header collapse state
function toggleSectionHeader(sectionHeaderId) {
    collapsedSections[sectionHeaderId] = !collapsedSections[sectionHeaderId];
    saveCollapsedSections(collapsedSections);
    
    // Find the section header row
    const sectionHeaderRow = document.querySelector(`[data-section-header-id="${sectionHeaderId}"]`);
    
    if (!sectionHeaderRow) {
        return;
    }
    
    // Find the container - it should be the next sibling
    let sectionHeaderTasksContainer = sectionHeaderRow.nextElementSibling;
    
    // If not found as next sibling, try querying by data attribute
    if (!sectionHeaderTasksContainer || !sectionHeaderTasksContainer.classList.contains('section-header-tasks')) {
        sectionHeaderTasksContainer = document.querySelector(`.section-header-tasks[data-section-header-id="${sectionHeaderId}"]`);
    }
    
    if (!sectionHeaderTasksContainer) {
        return;
    }
    
    updateSectionHeaderContainer(sectionHeaderRow, sectionHeaderTasksContainer, sectionHeaderId);
}

// Helper function to update section header container
function updateSectionHeaderContainer(sectionHeaderRow, sectionHeaderTasksContainer, sectionHeaderId) {
    const chevron = sectionHeaderRow.querySelector('.section-chevron');
    
    if (collapsedSections[sectionHeaderId]) {
        sectionHeaderTasksContainer.classList.add('collapsed');
        sectionHeaderTasksContainer.style.maxHeight = '0';
        sectionHeaderTasksContainer.style.opacity = '0';
        if (chevron) chevron.classList.remove('expanded');
    } else {
        sectionHeaderTasksContainer.classList.remove('collapsed');
        sectionHeaderTasksContainer.style.maxHeight = '10000px';
        sectionHeaderTasksContainer.style.opacity = '1';
        if (chevron) chevron.classList.add('expanded');
    }
    
    // Reposition bars after animation
    setTimeout(() => {
        positionTaskBars();
    }, 400);
}

// Initialize collapse/expand all buttons
function initCollapseExpandButtons() {
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const expandAllBtn = document.getElementById('expandAllBtn');
    
    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', () => {
            const allSections = document.querySelectorAll('[data-section-id]');
            allSections.forEach(sectionDiv => {
                const sectionId = sectionDiv.dataset.sectionId;
                if (!collapsedSections[sectionId]) {
                    toggleSection(sectionId);
                }
            });
        });
    }
    
    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            const allSections = document.querySelectorAll('[data-section-id]');
            allSections.forEach(sectionDiv => {
                const sectionId = sectionDiv.dataset.sectionId;
                if (collapsedSections[sectionId]) {
                    toggleSection(sectionId);
                }
            });
        });
    }
}

// Position all task bars
function positionTaskBars() {
    const firstCell = document.querySelector('.min-w-\\[120px\\]');
    if (!firstCell) return;
    
    const weekWidth = firstCell.offsetWidth;
    const allRows = document.querySelectorAll('[data-start-week]');
    
    // Filter out rows in collapsed sections
    const visibleRows = Array.from(allRows).filter(row => {
        const sectionContent = row.closest('.section-content');
        return sectionContent && !sectionContent.classList.contains('collapsed');
    });
    
    visibleRows.forEach(row => {
        const startWeek = parseInt(row.dataset.startWeek);
        const endWeek = parseInt(row.dataset.endWeek);
        const timelineRow = row.querySelector('.flex-1.flex.relative');
        if (!timelineRow) return;
        
        // Remove existing bars - catch all possible bar classes
        const existingBars = timelineRow.querySelectorAll('.task-bar');
        existingBars.forEach(bar => bar.remove());
        
        // Remove existing milestone
        const existingMilestone = timelineRow.querySelector('.milestone-star');
        if (existingMilestone) existingMilestone.remove();
        
        // Remove existing section indicators
        const existingIndicators = timelineRow.querySelectorAll('.bg-amber-500\\/60, .bg-orange-500\\/60');
        existingIndicators.forEach(indicator => indicator.remove());
        
        if (startWeek !== undefined && endWeek !== undefined && !isNaN(startWeek) && !isNaN(endWeek)) {
            const taskStatus = row.dataset.taskStatus || '';
            const task = { start: startWeek, end: endWeek, status: taskStatus };
            const barData = createSplitTaskBar(task, weekWidth, CURRENT_WEEK);
            
            // Check if this task should have a milestone
            const isMilestone = row.dataset.isMilestone === 'true';
            const taskName = row.dataset.taskName || 'Task';
            const isSectionHeader = taskName.startsWith('🔸') || taskName.startsWith('🔹') || taskName.startsWith('🔴') || taskName.startsWith('🟣');
            const isDiamondSection = taskName.startsWith('🔹');
            const isRedSection = taskName.startsWith('🔴');
            const isPurpleSection = taskName.startsWith('🟣');
            
            // Check if this is a Supervisor Meeting
            const sectionDiv = row.closest('.mb-6');
            const isSupervisorMeeting = (taskName === 'Supervisor Meeting 1' && sectionDiv && sectionDiv.querySelector('.section-header')?.textContent.includes('Title Finalisation')) ||
                                       (taskName === 'Supervisor Meeting 2' && sectionDiv && sectionDiv.querySelector('.section-header')?.textContent.includes('Report')) ||
                                       (taskName === 'Supervisor Meeting 3' && sectionDiv && sectionDiv.querySelector('.section-header')?.textContent.includes('Report'));
            
            // Only create task bars if it's not a milestone, not a section header, and not a supervisor meeting
            if (!isMilestone && !isSectionHeader && !isSupervisorMeeting) {
                // Create new bars based on segments
                const isChapter = taskName.startsWith('Chapter') && !row.classList.contains('pl-6') && !row.classList.contains('pl-8') && !row.classList.contains('pl-12');
                
                barData.segments.forEach((segment, index) => {
                    const taskBar = document.createElement('div');
                    let statusClass = '';
                    if (isChapter) {
                        // Chapter bars with cyan/teal styling
                        if (segment.status === 'done') {
                            statusClass = 'bg-cyan-600 border-2 border-cyan-400/70 shadow-lg shadow-cyan-500/30';
                        } else if (segment.status === 'ongoing') {
                            statusClass = 'bg-cyan-500 border-2 border-cyan-300/70 shadow-lg shadow-cyan-400/40';
                        } else {
                            statusClass = 'bg-cyan-700/50 border-2 border-cyan-500/50 opacity-70';
                        }
                    } else if (segment.status === 'done') {
                        statusClass = 'bg-emerald-600 border border-emerald-400/50';
                    } else if (segment.status === 'ongoing') {
                        statusClass = 'bg-blue-600 border border-blue-400/50';
                    } else {
                        // Upcoming tasks - use a subtle grey color (not white)
                        statusClass = 'bg-slate-600 border border-slate-500/50';
                    }
                    
                    const barHeight = isChapter ? 'h-9' : 'h-7';
                    taskBar.className = `absolute ${barHeight} rounded flex items-center justify-center text-xs font-semibold text-white cursor-pointer task-bar ${statusClass}`;
                    taskBar.style.left = `${segment.left || barData.left}px`;
                    taskBar.style.width = `${segment.width}px`;
                    taskBar.style.top = '4px';
                    taskBar.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                    if (startWeek === 0 && endWeek === 0) {
                        taskBar.title = `${taskName} (Proposal Phase)`;
                    } else {
                        taskBar.title = `${taskName} (Week ${startWeek} - Week ${endWeek})`;
                    }
                    
                    timelineRow.appendChild(taskBar);
                });
            }
            
            // Add icon for Supervisor Meetings instead of task bar
            if (isSupervisorMeeting && !isMilestone) {
                const meetingIcon = document.createElement('div');
                meetingIcon.className = 'absolute z-10 cursor-pointer';
                
                // Calculate position - center of the week
                let iconLeft;
                if (startWeek === 0 && endWeek === 0 && currentChartType === 'report') {
                    const proposalPhaseCell = timelineRow.firstElementChild;
                    const proposalWidth = proposalPhaseCell ? proposalPhaseCell.offsetWidth : 140;
                    iconLeft = proposalWidth / 2 - 12;
                } else {
                    const totalWidth = barData.segments.reduce((sum, s) => sum + s.width, 0);
                    iconLeft = barData.left + totalWidth / 2 - 12;
                }
                
                meetingIcon.style.left = `${iconLeft}px`;
                meetingIcon.style.top = '8px';
                meetingIcon.innerHTML = '📅';
                meetingIcon.style.fontSize = '28px';
                meetingIcon.style.setProperty('color', '#a855f7', 'important'); // purple-500
                meetingIcon.style.setProperty('text-shadow', '0 0 10px rgba(168, 85, 247, 0.8), 0 0 20px rgba(168, 85, 247, 0.6), 0 2px 4px rgba(0, 0, 0, 0.5)', 'important');
                meetingIcon.style.fontWeight = 'bold';
                meetingIcon.style.lineHeight = '1';
                meetingIcon.title = `${taskName} - Supervisor Meeting`;
                timelineRow.appendChild(meetingIcon);
            }
            
            // Add milestone if needed (only star, no bar)
            if (isMilestone) {
                const taskName = row.dataset.taskName || 'Task';
                const milestone = document.createElement('div');
                milestone.className = 'absolute z-10 milestone-star cursor-pointer';
                let milestoneLeft;
                if (startWeek === 0 && endWeek === 0 && currentChartType === 'report') {
                    // For Proposal Phase, get the Proposal Phase cell width (only for Report chart)
                    const proposalPhaseCell = timelineRow.firstElementChild;
                    const proposalWidth = proposalPhaseCell ? proposalPhaseCell.offsetWidth : 140;
                    milestoneLeft = proposalWidth / 2 - 12;
                } else {
                    const totalWidth = barData.segments.reduce((sum, s) => sum + s.width, 0);
                    milestoneLeft = barData.left + totalWidth / 2 - 12;
                }
                milestone.style.left = `${milestoneLeft}px`;
                milestone.style.top = '8px';
                
                // Check if this is a chapter milestone (Chapter X Finalised/Approved/Completed)
                const isChapterMilestone = /Chapter\s+\d+/.test(taskName) && 
                                          (taskName.includes('Finalised') || taskName.includes('Approved') || taskName.includes('Completed'));
                
                if (isChapterMilestone) {
                    // Make chapter completion milestones larger and more prominent
                    milestone.innerHTML = '✨';
                    milestone.style.fontSize = '32px';
                    milestone.className = 'absolute z-10 milestone-star milestone-star-chapter cursor-pointer';
                    milestone.style.setProperty('color', '#14b8a6', 'important'); // teal-500 - more vibrant
                    milestone.style.setProperty('text-shadow', '0 0 12px rgba(20, 184, 166, 1), 0 0 20px rgba(20, 184, 166, 0.8), 0 2px 4px rgba(0, 0, 0, 0.5)', 'important');
                    milestone.style.top = '4px';
                } else {
                    // Default gold color for other milestones
                    milestone.innerHTML = '⭐';
                    milestone.style.fontSize = '24px';
                    milestone.style.setProperty('color', '#fbbf24', 'important');
                    milestone.style.setProperty('text-shadow', '0 0 8px rgba(251, 191, 36, 0.8), 0 2px 4px rgba(0, 0, 0, 0.5)', 'important');
                }
                
                milestone.style.fontWeight = 'bold';
                milestone.style.lineHeight = '1';
                milestone.title = `${taskName} - Milestone`;
                timelineRow.appendChild(milestone);
            }
            
            // For chapters, add a visual indicator in the timeline area
            const isChapter = taskName.startsWith('Chapter') && !row.classList.contains('pl-6') && !row.classList.contains('pl-8') && !row.classList.contains('pl-12');
            if (isChapter && !isMilestone) {
                const chapterIndicator = document.createElement('div');
                chapterIndicator.className = 'absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyan-400 to-cyan-600 z-5 shadow-lg shadow-cyan-500/50';
                timelineRow.appendChild(chapterIndicator);
            }
            
            // For section headers (🔸, 🔹, or 🔴), add a visual indicator in the timeline area (no task bar)
            if (isSectionHeader && !isMilestone && !isChapter) {
                const sectionIndicator = document.createElement('div');
                const indicatorColor = isRedSection ? 'bg-red-500/60' : (isDiamondSection ? 'bg-orange-500/60' : 'bg-amber-500/60');
                sectionIndicator.className = `absolute left-0 top-0 bottom-0 w-1 ${indicatorColor} z-5`;
                timelineRow.appendChild(sectionIndicator);
            }
        }
    });
}

// Modal functions
function openTaskModal(task = null, sectionClass = null, sectionIndex = null, taskIndex = null) {
    const modal = document.getElementById('taskModal');
    const form = document.getElementById('taskForm');
    const title = document.getElementById('modalTitle');
    const sectionSelect = document.getElementById('taskSection');
    
    // Populate section select
    sectionSelect.innerHTML = '<option value="">Select Section</option>';
    projectData.forEach((section, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = section.section;
        if (sectionIndex !== null && sectionIndex === index) {
            option.selected = true;
        }
        sectionSelect.appendChild(option);
    });
    
    if (task) {
        title.textContent = 'Edit Task';
        document.getElementById('taskName').value = task.name;
        document.getElementById('taskStart').value = task.start;
        document.getElementById('taskEnd').value = task.end;
        document.getElementById('taskMilestone').checked = task.milestone || false;
        document.getElementById('taskSectionIndex').value = sectionIndex !== null ? sectionIndex : '';
        document.getElementById('taskIndex').value = taskIndex !== null ? taskIndex : '';
    } else {
        title.textContent = 'Add New Task';
        form.reset();
        document.getElementById('taskSectionIndex').value = '';
        document.getElementById('taskIndex').value = '';
    }
    
    modal.classList.remove('hidden');
}

function closeTaskModal() {
    document.getElementById('taskModal').classList.add('hidden');
    document.getElementById('taskForm').reset();
}

function deleteTask(task, sectionClass, sectionIndex = null, taskIndex = null) {
    if (!confirm(`Are you sure you want to delete "${task.name}"?`)) return;
    
    let idx = sectionIndex;
    if (idx === null) {
        idx = projectData.findIndex(s => s.sectionClass === sectionClass);
    }
    
    if (idx !== -1) {
        if (taskIndex !== null) {
            projectData[idx].tasks.splice(taskIndex, 1);
        } else {
            projectData[idx].tasks = projectData[idx].tasks.filter(t => t !== task);
        }
        saveProjectData();
        renderGanttChart();
    }
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    const body = document.body;
    
    if (!themeToggle) return;
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            localStorage.setItem('theme', 'light');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Tab Navigation
function initTabNavigation() {
    const tabGantt = document.getElementById('tabGantt');
    const tabMeetings = document.getElementById('tabMeetings');
    const ganttPage = document.getElementById('ganttPage');
    const meetingsPage = document.getElementById('meetingsPage');
    
    if (!tabGantt || !tabMeetings || !ganttPage || !meetingsPage) return;
    
    function switchTab(tab) {
        // Update tab buttons
        if (tab === 'gantt') {
            tabGantt.classList.add('active', 'bg-gradient-to-r', 'from-purple-500/30', 'to-purple-600/30', 'border-purple-400/50');
            tabGantt.classList.remove('bg-slate-800/50', 'border-slate-600/50');
            tabMeetings.classList.remove('active', 'bg-gradient-to-r', 'from-purple-500/30', 'to-purple-600/30', 'border-purple-400/50');
            tabMeetings.classList.add('bg-slate-800/50', 'border-slate-600/50');
            
            // Update pages
            ganttPage.classList.remove('hidden');
            meetingsPage.classList.add('hidden');
        } else {
            tabMeetings.classList.add('active', 'bg-gradient-to-r', 'from-purple-500/30', 'to-purple-600/30', 'border-purple-400/50');
            tabMeetings.classList.remove('bg-slate-800/50', 'border-slate-600/50');
            tabGantt.classList.remove('active', 'bg-gradient-to-r', 'from-purple-500/30', 'to-purple-600/30', 'border-purple-400/50');
            tabGantt.classList.add('bg-slate-800/50', 'border-slate-600/50');
            
            // Update pages
            meetingsPage.classList.remove('hidden');
            ganttPage.classList.add('hidden');
        }
    }
    
    tabGantt.addEventListener('click', () => switchTab('gantt'));
    tabMeetings.addEventListener('click', () => switchTab('meetings'));
}

// Initialize PDF Export
function initPdfExport() {
    const exportBtn = document.getElementById('exportPdf');
    if (!exportBtn) return;
    
    exportBtn.addEventListener('click', async () => {
        // Show loading state
        exportBtn.disabled = true;
        const originalHTML = exportBtn.innerHTML;
        exportBtn.innerHTML = '<svg class="animate-spin w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>';
        
        try {
            // Get the main container
            const element = document.querySelector('.container');
            if (!element) {
                throw new Error('Container not found');
            }
            
            // Configure PDF options
            const opt = {
                margin: [10, 10, 10, 10],
                filename: 'Project_Gantt_Chart.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { 
                    scale: 2,
                    useCORS: true,
                    logging: false,
                    backgroundColor: '#0f172a'
                },
                jsPDF: { 
                    unit: 'mm', 
                    format: 'a4', 
                    orientation: 'landscape'
                }
            };
            
            // Generate and download PDF
            await html2pdf().set(opt).from(element).save();
            
            // Show success feedback
            exportBtn.innerHTML = '<svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
            setTimeout(() => {
                exportBtn.innerHTML = originalHTML;
                exportBtn.disabled = false;
            }, 2000);
        } catch (error) {
            console.error('PDF export error:', error);
            alert('Error exporting PDF. Please try again.');
            exportBtn.innerHTML = originalHTML;
            exportBtn.disabled = false;
        }
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme toggle
    initThemeToggle();
    initPdfExport();
    
    // Initialize tab navigation
    initTabNavigation();
    
    // Update current week display
    function updateWeekDisplay() {
        const weekDisplay = `Week ${CURRENT_WEEK}`;
        document.getElementById('currentWeekDisplay').textContent = weekDisplay;
        const footerWeek = document.getElementById('footerCurrentWeek');
        if (footerWeek) {
            footerWeek.textContent = weekDisplay;
        }
        // Update active state in dropdown
        document.querySelectorAll('.week-option').forEach(opt => {
            if (parseInt(opt.dataset.week) === CURRENT_WEEK) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });
    }
    
    // Update week options with dates
    function updateWeekOptions() {
        document.querySelectorAll('.week-option').forEach(option => {
            const week = parseInt(option.dataset.week);
            const date = getWeekDate(week);
            const dateStr = formatDate(date);
            option.innerHTML = `<div class="flex items-center justify-between">
                <span>Week ${week}</span>
                <span class="text-xs text-emerald-300/60 font-medium">${dateStr}</span>
            </div>`;
        });
        updateWeekDisplay(); // Set active state after updating options
    }
    
    updateWeekOptions();
    
    // Week selector dropdown toggle
    const weekSelectorContainer = document.getElementById('weekSelectorContainer');
    const weekDropdown = document.getElementById('weekDropdown');
    
    weekSelectorContainer.addEventListener('click', (e) => {
        e.stopPropagation();
        weekDropdown.classList.toggle('hidden');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!weekSelectorContainer.contains(e.target) && !weekDropdown.contains(e.target)) {
            weekDropdown.classList.add('hidden');
        }
    });
    
    
    // Week option selection
    document.querySelectorAll('.week-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const selectedWeek = parseInt(option.dataset.week);
            CURRENT_WEEK = selectedWeek;
            saveProjectData();
            updateWeekDisplay();
            createWeekHeaders();
            renderGanttChart();
            weekDropdown.classList.add('hidden');
        });
    });
    
    // Add task button
    document.getElementById('addTaskBtn').addEventListener('click', () => {
        openTaskModal();
    });
    
    // Cancel button
    document.getElementById('cancelBtn').addEventListener('click', closeTaskModal);
    
    // Section select change
    const sectionSelect = document.getElementById('taskSection');
    sectionSelect.addEventListener('change', (e) => {
        document.getElementById('taskSectionIndex').value = e.target.value;
    });
    
    // Task form submit
    document.getElementById('taskForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const sectionSelectValue = document.getElementById('taskSection').value;
        const sectionIndex = sectionSelectValue !== '' ? parseInt(sectionSelectValue) : parseInt(document.getElementById('taskSectionIndex').value);
        const taskIndex = document.getElementById('taskIndex').value;
        const name = document.getElementById('taskName').value;
        const start = parseInt(document.getElementById('taskStart').value);
        const end = parseInt(document.getElementById('taskEnd').value);
        const milestone = document.getElementById('taskMilestone').checked;
        
        if (sectionIndex === '' || isNaN(sectionIndex) || !name || !start || !end) {
            alert('Please fill in all fields including selecting a section');
            return;
        }
        
        if (start > end) {
            alert('Start week must be less than or equal to end week');
            return;
        }
        
        const task = {
            name,
            start,
            end,
            milestone: milestone || false,
            status: determineStatus({ start, end }, CURRENT_WEEK)
        };
        
        if (taskIndex !== '' && !isNaN(parseInt(taskIndex))) {
            // Edit existing task
            projectData[sectionIndex].tasks[parseInt(taskIndex)] = task;
        } else {
            // Add new task
            projectData[sectionIndex].tasks.push(task);
        }
        
        saveProjectData();
        renderGanttChart();
        closeTaskModal();
    });
    
    // Close modal on outside click
    document.getElementById('taskModal').addEventListener('click', (e) => {
        if (e.target.id === 'taskModal') {
            closeTaskModal();
        }
    });
    
    // Close modal button
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeTaskModal);
    }
    
    // Initialize chart toggle
    initChartToggle();
    
    // Initialize
    createWeekHeaders();
    renderGanttChart();
});

// Initialize chart toggle functionality
function initChartToggle() {
    const toggleReport = document.getElementById('toggleReport');
    const toggleArtefact = document.getElementById('toggleArtefact');
    const toggleChapters = document.getElementById('toggleChapters');
    const toggleViva = document.getElementById('toggleViva');
    
    if (!toggleReport || !toggleArtefact || !toggleChapters || !toggleViva) return;
    
    // Update toggle UI based on current chart type
    function updateToggleUI() {
        // Remove active class from all buttons
        toggleReport.classList.remove('active');
        toggleArtefact.classList.remove('active');
        toggleChapters.classList.remove('active');
        toggleViva.classList.remove('active');
        
        // Add active class to current button
        if (currentChartType === 'report') {
            toggleReport.classList.add('active');
        } else if (currentChartType === 'artefact') {
            toggleArtefact.classList.add('active');
        } else if (currentChartType === 'chapters') {
            toggleChapters.classList.add('active');
        } else if (currentChartType === 'viva') {
            toggleViva.classList.add('active');
        }
    }
    
    // Switch chart function
    function switchChart(type) {
        if (currentChartType === type) return;
        
        // Save current data
        saveProjectData();
        
        // Switch chart type
        currentChartType = type;
        localStorage.setItem('currentChartType', currentChartType);
        
        // Load appropriate data
        projectData = loadProjectDataByType(currentChartType);
        
        // Debug: Log loaded data
        console.log('Switched to chart type:', currentChartType);
        console.log('Loaded projectData:', projectData);
        
        // Ensure sections are expanded by default for new chart types
        // Only collapse if explicitly set in localStorage
        if (projectData && Array.isArray(projectData)) {
            projectData.forEach(section => {
                if (section.sectionClass && !(section.sectionClass in collapsedSections)) {
                    // Section not in collapsedSections, so it should be expanded (default)
                    // Don't set it, just leave it undefined so it defaults to expanded
                }
            });
        }
        
        // Update UI
        updateToggleUI();
        
        // Re-render with appropriate week range
        const maxWeek = 12; // All charts use 12 weeks
        const showProposalPhase = currentChartType === 'report';
        createWeekHeaders(maxWeek, showProposalPhase);
        renderGanttChart();
    }
    
    // Event listeners
    toggleReport.addEventListener('click', () => switchChart('report'));
    toggleArtefact.addEventListener('click', () => switchChart('artefact'));
    toggleChapters.addEventListener('click', () => switchChart('chapters'));
    toggleViva.addEventListener('click', () => switchChart('viva'));
    
    // Initialize UI
    updateToggleUI();
}

// Handle window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        positionTaskBars();
    }, 250);
});
