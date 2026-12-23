
export const create = async (genre) => {
    await db.query(
        `INSERT INTO genres(genre)
        VALUE ?`,
        [genre]
    )
}

export const
