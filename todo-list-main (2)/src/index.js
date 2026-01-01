import './styles.css';
import avatar from '../images/avatar.jpg';
import magnify from '../images/magnify.svg';
import cog from '../images/cog-outline.svg';
import calendar from '../images/calendar-month-outline.svg';
import sidebar from '../images/sidebar-collapse.svg';
import project from '../images/project.svg';
import projectComplete from '../images/complete.svg';
import {insertInlineImageLeft, addSidebarListItem, addSidebarCollapseIcon} from './sidebar.js'
import {renderProjects, renderCompleted} from './render.js'

// insert avatar
insertInlineImageLeft(avatar, document.querySelector('.sidebar-header'), 'avatar', 'avatar');

// insert sidebar items
addSidebarListItem(magnify, 'Search', 'search-icon');
addSidebarListItem(cog, 'Settings', 'settings-icon');
addSidebarListItem(calendar, 'Calendar', 'calendar-icon');
addSidebarListItem(project, 'Projects', 'project-icon');
addSidebarListItem(projectComplete, 'Completed', 'complete-icon');

// insert sidebar collapse icon
addSidebarCollapseIcon(sidebar);

const projectsSidebar = document.getElementById('project-icon');
projectsSidebar.addEventListener('click', renderProjects);

const completedSidebar = document.getElementById('complete-icon');
completedSidebar.addEventListener('click', renderCompleted);
