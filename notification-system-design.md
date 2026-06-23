# Notification System Design
# Stage 1

## APIs

GET /notifications

Response

{
  "notifications":[]
}

GET /notifications/:id

POST /notifications/read

POST /notifications/read-all

DELETE /notifications/:id

## Real Time Notifications

Use WebSockets.

Flow:

Notification Service
        ↓
WebSocket Server
        ↓
Connected Students
# Stage 2

Database Choice

PostgreSQL

Reason:

- ACID compliance
- Reliable transactions
- Index support
- Scales to millions of notifications

Schema

Students

student_id PK
name
email

Notifications

id PK
student_id FK
notification_type
message
is_read
created_at

Stage 3
Original Query
SELECT *
FROM notifications
WHERE studentID = 1042
AND IsRead = false
ORDER BY createdAt DESC;
Problems
Uses SELECT * (fetches unnecessary columns).
No index on studentID.
No index on isRead.
Sorting becomes slow for large datasets.
Optimized Query
SELECT
    id,
    notificationType,
    message,
    createdAt
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
Recommended Index
CREATE INDEX idx_notifications
ON notifications(
    studentID,
    isRead,
    createdAt
);
Placement Notifications from Last 7 Days
SELECT
    id,
    message,
    createdAt
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 days'
ORDER BY createdAt DESC;
Explanation
Composite index speeds up filtering.
Avoiding SELECT * reduces data transfer.
Query becomes scalable for thousands of students.

# Stage 4

Use Redis Cache.

Benefits

- Reduces DB hits
- Faster response times

Tradeoffs

- Extra infrastructure
- Cache invalidation complexity
# Stage 5

Problem:

Current implementation is sequential.

50,000 users cause huge delay.

Solution:

Use Message Queue.

Kafka / RabbitMQ

Flow:

Notify All
      ↓
Producer
      ↓
Queue
      ↓
Workers
      ↓
Email + DB + Push

#Stage 6 
– Priority Inbox Feature
Objective

Design a Priority Inbox feature that displays the top 10 most important notifications for a student.

Approach

Each notification type is assigned a priority score:

Notification Type	Priority
Placement	5
Result	4
Internship	3
Event	2
General	1

The system calculates a priority score for every notification, sorts notifications in descending order of priority, and returns the top 10 notifications.

Algorithm
Assign priority scores to notification categories.
Sort notifications based on priority score.
Return the first 10 notifications.
Pseudocode
getPriority(notification):

    if Placement return 5
    if Result return 4
    if Internship return 3
    if Event return 2

    return 1

priorityInbox(notifications):

    sort notifications by priority descending

    return first 10 notifications
Time Complexity
Sorting: O(n log n)
Selecting top 10: O(10)

Overall Complexity:

O(n log n)
Benefits
Important notifications appear first.
Students can quickly view placement and result notifications.
Improves user experience by reducing information overload.