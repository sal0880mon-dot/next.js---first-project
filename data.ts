type Person = {
    id: number
    name: string
    age: number
    status: boolean
    city: string
}
export const users: Person[] = [
    {
        id: 1,
        name: 'Salmon',
        age: 15,
        status: true,
        city: 'Dushanbe',
    },
    {
        id: 2,
        name: 'John',
        age: 20,
        status: false,
        city: 'America',
    },
]

export const user = [
    {
        id: 4,
        name: 'Salmon'
    }
]

export const notes = [
    {
        id: 8392,
        title: 'кое что',
        content: 'погладить кота',
        category: "Study",
        createdAt: "2026-12-22"
    }
]

export const tasks = [
    {
        id: 1,
        title: "Learn Next.js",
        dueDate: "2026-12-23",
        priority: "High",
        status:false
    }
]