const DB=JSON.parse(localStorage.getItem('WorkoutTrackerSprint1')||'{"current":{},"history":[]}');
function saveDB(){localStorage.setItem('WorkoutTrackerSprint1',JSON.stringify(DB));}
