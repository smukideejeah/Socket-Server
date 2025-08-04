export default (array:any[], index: number) => {
    array.splice(index, 1);
    return array.filter(item => item !== undefined);
}