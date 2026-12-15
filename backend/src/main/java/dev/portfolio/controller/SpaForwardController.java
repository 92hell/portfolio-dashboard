package dev.portfolio.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Lets the app's own routes (/projects, /experience) load the React app instead of 404-ing.
 * Any other path is a real 404 (static/error/404.html, built from frontend/public), so typos and
 * old links are not served as a copy of the home page.
 */
@Controller
public class SpaForwardController {

    @GetMapping({"/projects", "/experience"})
    public String forward() {
        return "forward:/index.html";
    }
}
