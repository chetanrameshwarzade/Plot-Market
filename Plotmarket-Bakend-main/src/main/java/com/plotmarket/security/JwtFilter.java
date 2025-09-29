package com.plotmarket.security;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

	@Autowired
	private JwtService jwtService;

	@Autowired
	private MyUserDetailService userDetailService;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {

		// Skip JWT filter for login and register endpoints
		String path = request.getServletPath();

		if (path.equals("/api/otp/verify") || path.equals("/api/otp/send") || path.equals("/api/users/login")
				|| path.equals("/api/users/register") || path.equals("/api/users/verify")
				|| path.equals("/api/plots/allPlots") || path.startsWith("/api/image/")
				|| path.startsWith("/api/admin/by-status") || path.startsWith("/api/plots/by-plot-type-id")
				|| path.startsWith("/api/plottypes/popular")) {
			filterChain.doFilter(request, response);
			return;
		}

		String path1 = request.getRequestURI();
		if (path.endsWith(".jpeg") || path.endsWith(".jpg") || path.endsWith(".png")) {
			filterChain.doFilter(request, response); // don't apply filter for image files
			return;
		}

		String authHeader = request.getHeader("Authorization");
		String token = "";
		String userName = "";

		try {
			if (authHeader != null && authHeader.startsWith("Bearer ")) {
				token = authHeader.substring(7);
				userName = jwtService.extractUserName(token);
			}

			if (userName != null && SecurityContextHolder.getContext().getAuthentication() == null) {
				UserDetails userDetails = userDetailService.loadUserByUsername(userName);

				if (jwtService.validateToken(token, userDetails)) {
					UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(userDetails,
							null, userDetails.getAuthorities());
					authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
					SecurityContextHolder.getContext().setAuthentication(authToken);
				} else {
					throw new RuntimeException("JWT Token is invalid or expired");
				}
			}

			filterChain.doFilter(request, response);

		} catch (Exception e) {
			response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
			response.setContentType("application/json");
			response.getWriter().write("{\"error\": \"" + e.getMessage() + "\"}");
		}

	}
}
