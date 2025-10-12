const token = process.env.TMDB_TOKEN;

async function fetchCast(id) {
    const res = await fetch(`https://api.themoviedb.org/3/person/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return await res.json();
}

function formatBirthday(dateString) {
    const birthday = new Date(dateString)

    const formatBirthday = birthday.toLocaleDateString("en-us", {
        dateStyle: "full"
    })

    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear()
    const monthDif = today.getMonth() - birthday.getMonth()
    if (monthDif < 0 || (monthDif === 0 && today.getDay() - birthday.getDay() < 0))
        age--;

    return `${formatBirthday} (${age} years old)`
}

function getGender(value) {
    switch (value) {
        case 0:
            return "Not set / not specified";
        case 1:
            return "Female";
        case 2:
            return "Male";
        case 3:
            return "Non-binary";
        default:
            return "Unknown value";
    }
}


export default async function Person({ params }) {
    const { id } = await params;
    const person = await fetchCast(id);

    const profile = "https://image.tmdb.org/t/p/w185";

    return (
        <>
            <h1 className="font-bold text-3xl mb-3">
                {person.name}
            </h1>

            {person.profile_path ? (
                <img src={profile + person.profile_path} />
            ) : (
                <div></div>
            )}

            <h3 className="font-bold mt-3 text-lg">
                Biography
            </h3>
            <p className="mt-1">{person.biography}</p>

            <h3 className="font-bold mt-3 text-lg">
                Personal Info
            </h3>

            <div className="mt-1">
                <p className="font-semibold">Known for</p>
                <p>{person.known_for_department}</p>

                <p className="font-semibold mt-3">Birthday</p>
                <p>{formatBirthday(person.birthday)}</p>

                <p className="font-semibold mt-3">Gender</p>
                <p>{getGender(person.gender)}</p>

                <p className="font-semibold mt-3">Place of Birth</p>
                <p>{person.place_of_birth}</p>

            </div>

        </>
    )
}