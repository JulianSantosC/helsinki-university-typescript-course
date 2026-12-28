interface ExerciseData {
    periodLength: number;
    trainingDays: number;
    success: boolean;
    rating: number;
    ratingDescription: string;
    target: number;
    average: number;
}

interface rating {
    ratingValue: number;
    ratingDescription: string;
}


/*
There are three rating levels:
    1. Less than 60%
    2. From 60% to 100% (exclusive)
    3. 100% or more

Note: the average is already a percentage value
*/
const getRatingDescription = (average: number, target: number): rating => {
    const averageInPercentage = (average / target) * 100
    if (averageInPercentage < 60) {
        return  {
            ratingValue: 1,
            ratingDescription: 'It is a good start. Keep trying to build your muscles :D'
        }
    } else if (averageInPercentage >= 60 && averageInPercentage < 100) {
        return {
            ratingValue: 2,
            ratingDescription: 'Keep going! you were to a few steps away from reaching your goal, the next time you will do it!'
        }
    } else { // averageInPercentage >= 100
        return {
            ratingValue: 3,
            ratingDescription: 'Excellent, you did it! Congratulations, keep it up'
        }
    }
}

const calculateExercise = (hoursByDay: number[], target: number): ExerciseData => {
    const periodLength = hoursByDay.length;
    let trainingDays = 0;
    let totalHours = 0;
    hoursByDay.forEach(hours => {
        // Calculate training Days
        if (hours > 0) trainingDays += 1;

        // Calculate total training hours time
        totalHours += hours
    });

    // Calculate average
    const average = totalHours / periodLength;

    return {
        periodLength: periodLength,
        trainingDays: trainingDays,
        success: average >= target,
        rating: getRatingDescription(average, target).ratingValue,
        ratingDescription: getRatingDescription(average, target).ratingDescription,
        target: target,
        average: average
    }
}


// Call the function
console.log(calculateExercise([3, 0, 2, 4.5, 0, 0, 1], 2));