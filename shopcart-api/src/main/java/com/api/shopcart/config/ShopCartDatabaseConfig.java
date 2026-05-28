package com.api.shopcart.config;

import java.util.HashMap;
import java.util.Map;

import javax.sql.DataSource;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.jpa.EntityManagerFactoryBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import com.zaxxer.hikari.HikariDataSource;


import jakarta.persistence.EntityManagerFactory;

@Configuration
@EnableTransactionManagement
@EnableJpaRepositories(
		basePackages = {"com.api.shopcart.repositories"},
		entityManagerFactoryRef = "shopCartEntityManager",
		transactionManagerRef = "shopCartTransactionManager"
		
		)
@Profile({"dev", "prod"})
public class ShopCartDatabaseConfig {

	private static final Logger log = LoggerFactory.getLogger(ShopCartDatabaseConfig.class);
	
	@Value("${shopcart.datasource.hikari.pool-name}")
	private String poolName;
	
	@Primary
	@Bean(name = "shopCartDataSource")
	@ConfigurationProperties(prefix = "shopcart.datasource.hikari")
	public HikariDataSource shopCartDataSource() {
		log.info("Inicializando conexão com o banco {}", poolName);
		return new HikariDataSource();
	};
	
	@Primary
	@Bean("shopCartEntityManager")
	public LocalContainerEntityManagerFactoryBean shopCartEntityManager(
			EntityManagerFactoryBuilder builder,
			@Qualifier("shopCartDataSource") DataSource localDataSource
			) {
		
		Map<String, Object> props = new HashMap<>();
		
		props.put("hibernate.dialect",
				"org.hibernate.dialect.PostgreSQLDialect"
				);
		
		return builder
				.dataSource(localDataSource)
				.packages("com.api.shopcart.models")
				.properties(props)
				.persistenceUnit("shopCart")
				.build();
	};
	
	@Primary
	@Bean("shopCartTransactionManager")
	public PlatformTransactionManager shopCartTransactionManager(
			@Qualifier("shopCartEntityManager") EntityManagerFactory entityManagerFactory
			) {
		return new JpaTransactionManager(entityManagerFactory);
	};
};
