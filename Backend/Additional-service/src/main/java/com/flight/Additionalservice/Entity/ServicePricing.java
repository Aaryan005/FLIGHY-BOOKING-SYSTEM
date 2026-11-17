    package com.flight.Additionalservice.Entity;

    import jakarta.persistence.*;
    import lombok.AllArgsConstructor;
    import lombok.Getter;
    import lombok.NoArgsConstructor;
    import lombok.Setter;

    import java.math.BigDecimal;
    @Entity
    @Table(name = "service_pricing")
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public class ServicePricing {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @Enumerated(EnumType.STRING)
        private ServiceCode serviceCode;

        private String serviceName;

        private String description;

        private BigDecimal price;

        private Boolean active = true;
    }