
const request = require("supertest");
const app = require("../src/app");

const auth = (token) => `Bearer ${token}`;

describe("Secure Access Control Tests", () => {

    test("1. Student can read own result", async () => {
        const res = await request(app)
            .get("/api/results/1001")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(200);
        expect(res.body.studentId).toBe(1001);
    });

    test("2. Teacher can read another student's result", async () => {
        const res = await request(app)
            .get("/api/results/1002")
            .set("Authorization", auth("teacher-token"));

        expect(res.status).toBe(200);
    });

    test("3. Admin can view users", async () => {
        const res = await request(app)
            .get("/api/admin/users")
            .set("Authorization", auth("admin-token"));

        expect(res.status).toBe(200);
    });

    test("4. Missing token receives 401", async () => {
        const res = await request(app)
            .get("/api/results/1001");

        expect(res.status).toBe(401);
    });

    test("5. Invalid token receives 401", async () => {
        const res = await request(app)
            .get("/api/results/1001")
            .set("Authorization", auth("wrong-token"));

        expect(res.status).toBe(401);
    });

    test("6. Student cannot read another student's result", async () => {
        const res = await request(app)
            .get("/api/results/1002")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(403);
    });

    test("7. Student cannot access admin users", async () => {
        const res = await request(app)
            .get("/api/admin/users")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(403);
    });

    test("8. Teacher cannot access admin users", async () => {
        const res = await request(app)
            .get("/api/admin/users")
            .set("Authorization", auth("teacher-token"));

        expect(res.status).toBe(403);
    });

    test("9. Fake X-Role header cannot give admin access", async () => {
        const res = await request(app)
            .get("/api/admin/stats")
            .set("Authorization", auth("student-token"))
            .set("X-Role", "admin");

        expect(res.status).toBe(403);
    });

    test("10. Student cannot change own role", async () => {
        const res = await request(app)
            .put("/api/profile")
            .set("Authorization", auth("student-token"))
            .send({ role: "admin" });

        expect(res.status).toBe(200);
        expect(res.body.role).toBe("student");
    });

    test("11. Student cannot download reports", async () => {
        const res = await request(app)
            .get("/api/download")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(403);
    });

    test("12. Path traversal is blocked", async () => {
        const res = await request(app)
            .get("/api/download")
            .query({ file: "../../package.json" })
            .set("Authorization", auth("teacher-token"));

        expect([403, 404]).toContain(res.status);
    });

    test("13. Student cannot delete another user", async () => {
        const res = await request(app)
            .delete("/api/admin/users/1002")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(403);
    });

    test("14. Unknown route returns 404", async () => {
        const res = await request(app)
            .get("/api/unknown");

        expect(res.status).toBe(404);
    });

    test("15. Student cannot update another user's role", async () => {
        const res = await request(app)
            .put("/api/profile")
            .set("Authorization", auth("student-token"))
            .send({ id: 9001, role: "admin" });

        expect(res.status).toBe(200);
        expect(res.body.role).toBe("student");
    });

    test("16. Admin can access admin statistics", async () => {
        const res = await request(app)
            .get("/api/admin/stats")
            .set("Authorization", auth("admin-token"));

        expect(res.status).toBe(200);
        expect(res.body.totalUsers).toBeDefined();
    });

    test("17. Student cannot access admin statistics", async () => {
        const res = await request(app)
            .get("/api/admin/stats")
            .set("Authorization", auth("student-token"));

        expect(res.status).toBe(403);
    });

    test("18. Teacher can download reports", async () => {
        const res = await request(app)
            .get("/api/download")
            .set("Authorization", auth("teacher-token"));

        expect(res.status).toBe(200);
    });

});
