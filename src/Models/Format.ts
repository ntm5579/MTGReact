type teams = "free-for-all" | "1v1" | "2v2" |"1v3";

export default class Format {
    constructor(
        title: string,
        description: string,
        numberOfPlayers: number,
        deckSize: number | number[],
        teams: teams,
        startingLife: number,
        mulliganRules?: string,
        additionalRules?: string
    ){
        this.title = title;
        this.description = description;
        this.numberOfPlayers = numberOfPlayers;
        this.deckSize = deckSize;
        this.teams = teams;
        this.startingLife = startingLife;
        this.mulliganRules = mulliganRules;
        this.additionalRules = additionalRules;
    }

    title!: string
    description!: string
    numberOfPlayers!: number
    deckSize!: number | number[]
    teams!: teams
    startingLife!: number
    mulliganRules?: string
    additionalRules?: string
}