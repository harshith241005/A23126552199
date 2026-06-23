function score(notification) {

    const weights = {
        Placement: 3,
        Result: 2,
        Event: 1
    };

    return weights[notification.Type];
}