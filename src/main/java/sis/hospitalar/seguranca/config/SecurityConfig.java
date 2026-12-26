package sis.hospitalar.seguranca.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.service.JwtService;
import sis.hospitalar.seguranca.service.TokenRevogadoService;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain cadeiaDeFiltros(HttpSecurity http,
                                               JwtService jwtService,
                                               TokenRevogadoService tokensRevogados) throws Exception {
        http
                // API stateless, sem cookies de sessao: CSRF nao se aplica
                .csrf(csrf -> csrf.disable())
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .authorizeHttpRequests(a -> a
                        .requestMatchers(HttpMethod.POST,
                                "/api/utentes",
                                "/api/auth/login",
                                "/api/auth/refresh").permitAll()
                        .requestMatchers(HttpMethod.GET,
                                "/api/entidades-financeiras",
                                "/api/especialidades/**",
                                "/api/medicos/**",
                                "/api/exames/**",
                                "/actuator/health").permitAll()
                        .requestMatchers("/api/marcacoes/**").hasAuthority(Perfil.UTENTE.autoridade())
                        .requestMatchers("/api/rcu/**").hasAuthority(Perfil.UTENTE.autoridade())
                        .anyRequest().authenticated())
                .addFilterBefore(new JwtAuthenticationFilter(jwtService, tokensRevogados),
                        UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuracao) throws Exception {
        return configuracao.getAuthenticationManager();
    }
}