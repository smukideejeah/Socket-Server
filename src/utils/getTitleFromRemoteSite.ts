export default async (url: string) =>{
    try {
        const response = await fetch(url);
        if (!response.ok) {
            return "";
        }

        const html = await response.text();
        const match = html.match(/<title>(.*?)<\/title>/si);
        if (!match) {
            return "";
        }

        let title = match[1].replace(/\s+/g, ' ').trim();
        return title;
    } catch (error) {
        console.error('Error fetching the URL:', error);
        return "";
    }
}