const generateTaskBreakdown = async (title, description = "") => {
    const steps = [
        `Understand the requirements for: ${title}`,
        "Divide the work into smaller tasks",
        "Complete the first task",
        "Review the completed work",
        "Finalize and verify the result",
    ];

    return {
        title,
        description,
        steps: steps.map((step, index) => ({
            step: index + 1,
            title: step,
            completed: false,
        })),
        provider: "mock",
    };
};

module.exports = { generateTaskBreakdown };