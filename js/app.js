const daySelect = document.getElementById('daySelect');

Object.keys(PROGRAMS).forEach(d => {
    daySelect.innerHTML += `<option>${d}</option>`;
});

function progress() {

    const completed =
        document.querySelectorAll('.done').length;

    const total =
        document.querySelectorAll('.exercise').length;

    document.getElementById(
        'progress'
    ).innerHTML =
        `Completed: ${completed}/${total}`;
}

function exKey(day, ex) {
    return day + '__' + ex;
}
function getLastPerformance(exerciseName) {

    const history =
        DB.history || [];

    for (
        let i = history.length - 1;
        i >= 0;
        i--
    ) {

        const workout =
            history[i];

        if (!workout.exercises) {
            continue;
        }

        const exercise =
            workout.exercises.find(
                e =>
                e.exerciseName ===
                exerciseName
            );

        if (exercise) {

            return {

                date:
                    workout.date,

                ...exercise

            };

        }

    }

    return null;
}
function render() {

    const day = daySelect.value;

    const root =
        document.getElementById(
            'exerciseList'
        );

    root.innerHTML = '';

    PROGRAMS[day].forEach(ex => {

        const saved =
            DB.current[
                exKey(day, ex)
            ] const lastPerformance =
    getLastPerformance(
        ex
    );|| {

                tempo: '3110',

                rest: '120',

                sets: [
                    {
                        reps: '',
                        weight: '',
                        rpe: ''
                    }
                ],

                comments: '',

                difficulty: '',

                pain: ''

            };

        const div =
            document.createElement(
                'div'
            );

        div.className =
            'exercise' +
            (
                saved.completed
                    ? ' done'
                    : ''
            );

        div.innerHTML = `

            <div class="exercise-header">

                ${ex}

                <span>▼</span>

            </div>

            <div class="exercise-body">

                <div class="last-performance">

                    <div class="last-performance">

    ${
    lastPerformance

        ?

        `
        <strong>
            Last Performance
        </strong>

        <br>

        ${lastPerformance.date}

        <br>

        Tempo :
        ${lastPerformance.tempo}

        <br>

        Rest :
        ${lastPerformance.rest}
        `

        :

        `Last Performance: No History`
    }

</div>

                </div>

                <label>Tempo</label>

                <input
                    class="tempo"
                    value="${saved.tempo}">

                <label>Rest</label>

                <input
                    class="rest"
                    value="${saved.rest}">

                <div class="sets"></div>

                <button
                    class="addSet">

                    + Add Set

                </button>

                <label>Difficulty</label>

                <input
                    class="difficulty"
                    value="${saved.difficulty}">

                <label>Pain Level</label>

                <input
                    class="pain"
                    value="${saved.pain}">

                <textarea
                    class="comments">${saved.comments}</textarea>

                <button
                    class="complete">

                    Complete Exercise

                </button>

            </div>

        `;

        root.appendChild(div);

        const setsDiv =
            div.querySelector(
                '.sets'
            );

        function persist() {

            saved.tempo =
                div.querySelector(
                    '.tempo'
                ).value;

            saved.rest =
                div.querySelector(
                    '.rest'
                ).value;

            saved.comments =
                div.querySelector(
                    '.comments'
                ).value;

            saved.difficulty =
                div.querySelector(
                    '.difficulty'
                ).value;

            saved.pain =
                div.querySelector(
                    '.pain'
                ).value;

            DB.current[
                exKey(day, ex)
            ] = saved;

            saveDB();
        }

        function drawSets() {

            setsDiv.innerHTML = '';

            saved.sets.forEach(
                (s, i) => {

                    const row =
                        document.createElement(
                            'div'
                        );

                    row.className =
                        'setrow';

                    row.innerHTML = `

                        <input
                            placeholder="Reps"
                            value="${s.reps || ''}">

                        <input
                            placeholder="Weight"
                            value="${s.weight || ''}">

                        <input
                            placeholder="RPE 1-11"
                            value="${s.rpe || ''}">

                        <button>x</button>

                    `;

                    const inputs =
                        row.querySelectorAll(
                            'input'
                        );

                    inputs[0].oninput =
                        e => {

                            s.reps =
                                e.target.value;

                            persist();
                        };

                    inputs[1].oninput =
                        e => {

                            s.weight =
                                e.target.value;

                            persist();
                        };

                    inputs[2].oninput =
                        e => {

                            s.rpe =
                                e.target.value;

                            persist();
                        };

                    row
                        .querySelector(
                            'button'
                        )
                        .onclick = () => {

                            saved.sets.splice(
                                i,
                                1
                            );

                            drawSets();

                            persist();
                        };

                    setsDiv.appendChild(
                        row
                    );
                }
            );
        }

        drawSets();

        div.querySelector(
            '.exercise-header'
        ).onclick = () =>
            div.classList.toggle(
                'open'
            );

        div.querySelector(
            '.addSet'
        ).onclick = () => {

            saved.sets.push({

                reps: '',

                weight: '',

                rpe: ''

            });

            drawSets();

            persist();
        };

        [
            'tempo',
            'rest',
            'comments',
            'difficulty',
            'pain'
        ].forEach(c => {

            div.querySelector(
                '.' + c
            ).oninput = persist;

        });

        div.querySelector(
            '.complete'
        ).onclick = () => {

            saved.completed = true;

            div.classList.add(
                'done'
            );

            persist();

            progress();
        };

    });

    progress();
}

daySelect.onchange = render;

render();

document.getElementById(
    'finishBtn'
).onclick = () => {

    const day =
        daySelect.value;

    const workoutSession = {

        workoutName:
            day,

        date:
            new Date()
                .toLocaleString(),

        exercises: []

    };

    Object.keys(DB.current)

        .filter(
            key =>
                key.startsWith(
                    day + '__'
                )
        )

        .forEach(key => {

            const exerciseName =
                key.replace(
                    day + '__',
                    ''
                );

            workoutSession
                .exercises
                .push({

                    exerciseName,

                    ...DB.current[key]

                });

        });

    DB.history.push(
        workoutSession
    );

    saveDB();

    alert(
        'Workout Saved'
    );

};
