export default (date: Date) => {
    return date.toISOString().replace("T"," ").substring(0, 19);
}