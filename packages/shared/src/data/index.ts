// Barrel export for all data

// Export mock data arrays
export { students } from './students';
export { mualims } from './mualims';
export { parents } from './parents';
export { admins } from './admins';
export { subjects } from './subjects';
export { razredi } from './razredi';
export { messages } from './messages';
export { studentNotes } from './notes';
export { subjectCompletions } from './completions';
export { classSessions } from './classSessions';
export { attendanceRecords } from './attendanceRecords';
export { absenceReports } from './absenceReports';
export { lessonCompletions } from './lessonCompletions';
export { notifications } from './notifications';

// Export stepen plans
export * from './stepenPlans';

// Export all helper functions
export * from './helpers';
export * from '../classSessionHelpers';
export * from '../attendanceHelpers';
export * from '../absenceHelpers';
export * from '../lessonCompletionHelpers';
export * from '../notificationHelpers';

// Export student notes functions
export * from './notes';

// Export learning materials
export * from './learningMaterials';

// Export other data
export * from './progressConstants';
export * from './multitenancy';
