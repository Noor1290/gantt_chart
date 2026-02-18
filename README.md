# Project Development Timeline - Gantt Chart

A beautiful, interactive web-based Gantt chart with full task management capabilities, built with Tailwind CSS.

## Features

- **Modern Design**: Dark theme with Tailwind CSS, gradient accents, and smooth animations
- **Interactive Task Management**: 
  - Add new tasks to any section
  - Edit existing tasks
  - Delete tasks
  - All changes are saved to localStorage
- **Dynamic Week Selection**: Change the current week and all task bars update automatically
- **Smart Status Indicators**: 
  - ✅ **Done** (Green) - Tasks completed before current week
  - 🔵 **On-Going** (Blue) - Tasks currently in progress (shows green for completed portion, blue for remaining)
  - ⚪ **Upcoming** (Gray) - Tasks scheduled for future weeks
- **Milestone Markers**: Animated star (⭐) indicators for major completion points
- **Current Week Highlight**: Prominent glowing green line marking the current week
- **Split Task Bars**: Ongoing tasks show green (done portion) and blue (ongoing portion) segments
- **Responsive Design**: Works beautifully on desktop and mobile devices

## How to Use

1. Simply open `index.html` in any modern web browser
2. No additional setup required - uses Tailwind CDN
3. **Change Current Week**: Use the dropdown in the header to change the current week
4. **Add Task**: Click the "+ Add Task" button to add a new task
5. **Edit Task**: Hover over any task and click "Edit"
6. **Delete Task**: Hover over any task and click "Delete"
7. All changes are automatically saved to your browser's localStorage

## Project Sections

1. **Frontend - 3D Models** 🎨
2. **Frontend - 3D Website Deployment** 🌐
3. **Villa** 🏠
4. **Backend** ⚙️
5. **Report** 📄

## Timeline

- **Week 1**: January 19, 2026
- **Current Week**: Adjustable via dropdown (default: Week 6)
- **Total Duration**: 12 weeks

## Technologies Used

- **HTML5**: Structure
- **Tailwind CSS**: Styling (via CDN)
- **Vanilla JavaScript**: Functionality and interactivity
- **localStorage**: Data persistence

## Key Features Explained

### Split Task Bars
Tasks that are "ongoing" (start before current week but end on or after current week) are displayed with two segments:
- **Green segment**: Represents the completed portion (weeks before current week)
- **Blue segment**: Represents the ongoing portion (current week and beyond)

### Milestone Stars
Tasks marked as milestones display an animated star (⭐) at the end of their timeline bar.

### Data Persistence
All tasks and the current week selection are automatically saved to localStorage, so your changes persist across browser sessions.

Enjoy your beautiful, interactive Gantt chart! 🚀
