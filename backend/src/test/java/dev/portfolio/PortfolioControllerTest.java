package dev.portfolio;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "portfolio.github.username=")
@AutoConfigureMockMvc
class PortfolioControllerTest {

    @Autowired
    MockMvc mvc;

    @Test
    void servesProfile() throws Exception {
        mvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").isNotEmpty())
                // Known with the profile, so the CV button never waits on GitHub.
                .andExpect(jsonPath("$.hasCv").value(true))
                .andExpect(jsonPath("$.skills").isArray())
                // Highlights are short qualitative statements (title + sentence), not numeric claims.
                .andExpect(jsonPath("$.highlights[0].title").isNotEmpty())
                .andExpect(jsonPath("$.highlights[0].text").isNotEmpty())
                .andExpect(jsonPath("$.highlights[0].value").doesNotExist())
                // Wins are verified results told as a story: optional "before", an "after", and context.
                .andExpect(jsonPath("$.wins[0].title").isNotEmpty())
                .andExpect(jsonPath("$.wins[0].after").isNotEmpty())
                .andExpect(jsonPath("$.wins[0].detail").isNotEmpty())
                // The library app is featured first, with its live demo (through the page that wakes the
                // free server, so visitors never face a blank wait) and its public code.
                .andExpect(jsonPath("$.featuredProjects[0].name").value("Library Management System"))
                .andExpect(jsonPath("$.featuredProjects[0].demoUrl").value("https://92hell.github.io/library-management-dashboard/"))
                .andExpect(jsonPath("$.featuredProjects[0].url").value("https://github.com/92hell/library-management-dashboard"))
                // Then the jastip app, also with a live demo behind its wake-up page.
                .andExpect(jsonPath("$.featuredProjects[1].name").value("Titip Laili Yuk: jastip app"))
                .andExpect(jsonPath("$.featuredProjects[1].demoUrl").value("https://92hell.github.io/jastip-pos/"))
                .andExpect(jsonPath("$.featuredProjects[1].url").value("https://github.com/92hell/jastip-pos"));
    }

    @Test
    void reposDisabledWithoutUsername() throws Exception {
        mvc.perform(get("/api/repos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.enabled").value(false))
                .andExpect(jsonPath("$.unavailable").value(false))
                .andExpect(jsonPath("$.repos").isEmpty())
                .andExpect(jsonPath("$.hasCv").doesNotExist());
    }

    @Test
    void spaRoutesForwardButAssetsDoNot() throws Exception {
        mvc.perform(get("/experience")).andExpect(status().isOk());
        mvc.perform(get("/projects")).andExpect(status().isOk());
        mvc.perform(get("/assets/missing.js")).andExpect(status().isNotFound());
    }

    @Test
    void unknownPathsAreNotFound() throws Exception {
        mvc.perform(get("/no-such-page")).andExpect(status().isNotFound());
        mvc.perform(get("/Experience")).andExpect(status().isNotFound());
    }

    @Test
    void servesCvPdf() throws Exception {
        mvc.perform(get("/api/cv"))
                .andExpect(status().isOk())
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers
                        .content().contentType("application/pdf"));
    }
}
