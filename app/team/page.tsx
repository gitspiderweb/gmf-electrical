// Add or update team members here as needed
const team = [
    { name: 'Engr. Gerald M. Flores', role: 'Founder & Lead Engineer' },
    // Add more team members here
    // { name: 'Name', role: 'Role' },
]

export default function TeamPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Our Team</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    Meet the engineers and staff behind GMF Electrical Supply and Services.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {team.map((member) => (
                    <div key={member.name} className="border rounded-xl p-6 flex items-center gap-4">
                        <div className="bg-yellow-100 text-yellow-600 font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                            {member.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800">{member.name}</p>
                            <p className="text-sm text-gray-500">{member.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
