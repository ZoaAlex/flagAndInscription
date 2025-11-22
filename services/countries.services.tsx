export default class countrieService {
    constructor() {
    }

    static async getAllCountries(){
        try{
        const response = await fetch("https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/curiexplore-pays/records?limit=20");
        const data = await response.json();
        return data.results.map((country:any)=>({
            id: country.iso3,
            name: country.name_fr,
            flag: country.flag
        }));
    }    catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
}
}
