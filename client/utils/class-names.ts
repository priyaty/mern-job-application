export const classNames = (classes: string): string => {
    let classesReceived = classes.trim().split(" ");
    let newClasses = "";

    for(let i = 0; i < classesReceived.length; i++){
        const classItem = classesReceived[i];
        if(classItem !== 'undefined'){
            newClasses = newClasses + " " + classItem;
        }
    }

    return newClasses.trim();
}