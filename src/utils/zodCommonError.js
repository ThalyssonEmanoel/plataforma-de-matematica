export async function zodCommon(error) {
    return error.issues.map(issue => ({
        path: issue.path[0],
        message: issue.message
    }));
}
