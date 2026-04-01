

export const sectionHeadings = async () => {
    const response = await fetch("./data/sectionHeadings.json");
    if(!response.ok) {
        throw Error("failed to fetch data")
    }
    return await response.json();
}