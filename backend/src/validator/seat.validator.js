const validateSetSeats = (body = {}) => {
    const errors = [];

    if (!Array.isArray(body.seats)) {
        return [
            {
                field: "seats",
                message: "Data seats wajib berupa array"
            }
        ];
    }

    const seenSeatNumbers = new Set();
    const seenCoords = new Set();

    body.seats.forEach((seat, index) => {
        if (!seat || typeof seat !== "object" || Array.isArray(seat)) {
            errors.push({
                field: `seats[${index}]`,
                message: "Setiap item kursi wajib berupa objek"
            });
            return;
        }

        const noKursi = typeof seat.no_kursi === "string" ? seat.no_kursi.trim() : "";
        if (!noKursi) {
            errors.push({
                field: `seats[${index}].no_kursi`,
                message: "No kursi tidak boleh kosong"
            });
        } else if (seenSeatNumbers.has(noKursi)) {
            errors.push({
                field: `seats[${index}].no_kursi`,
                message: `No kursi ${noKursi} duplikat dalam satu request`
            });
        } else {
            seenSeatNumbers.add(noKursi);
        }

        if (typeof seat.baris_label !== "string" || !seat.baris_label.trim()) {
            errors.push({
                field: `seats[${index}].baris_label`,
                message: "Baris label wajib berupa string dan tidak boleh kosong"
            });
        }

        const barisValid = typeof seat.baris_grid === "number" && Number.isInteger(seat.baris_grid);
        if (!barisValid) {
            errors.push({
                field: `seats[${index}].baris_grid`,
                message: "Baris grid wajib berupa angka dan tidak boleh null"
            });
        }

        const kolomValid = typeof seat.kolom_grid === "number" && Number.isInteger(seat.kolom_grid);
        if (!kolomValid) {
            errors.push({
                field: `seats[${index}].kolom_grid`,
                message: "Kolom grid wajib berupa angka dan tidak boleh null"
            });
        }

        if (barisValid && kolomValid) {
            const coordKey = `${seat.baris_grid}:${seat.kolom_grid}`;
            if (seenCoords.has(coordKey)) {
                errors.push({
                    field: `seats[${index}]`,
                    message: `Koordinat baris_grid ${seat.baris_grid} dan kolom_grid ${seat.kolom_grid} duplikat`
                });
            } else {
                seenCoords.add(coordKey);
            }
        }
    });

    return errors;
};
export default validateSetSeats
