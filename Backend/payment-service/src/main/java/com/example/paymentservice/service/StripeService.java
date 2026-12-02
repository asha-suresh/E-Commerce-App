package com.example.paymentservice.service;

import com.example.paymentservice.dto.OrderResponseDto;
import com.example.paymentservice.dto.StripeResponse;
import com.example.paymentservice.entity.Payment;
import com.example.paymentservice.entity.PaymentStatus;
import com.example.paymentservice.repository.PaymentRepository;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;


@Service
public class StripeService {

    @Value("${stripe.secretkey}")
    private String secretKey;

    @Autowired
    private PaymentRepository paymentRepository;

    public StripeResponse checkoutProduct(OrderResponseDto productReqest) {
        Stripe.apiKey = secretKey;
        SessionCreateParams.LineItem.PriceData.ProductData productData = SessionCreateParams.LineItem.PriceData.ProductData.builder()
                .setName(productReqest.getOrderName()).build();

        SessionCreateParams.LineItem.PriceData priceData =
                SessionCreateParams.LineItem.PriceData.builder()
                        .setCurrency(productReqest.getCurrency() == null ? "GBP" : productReqest.getCurrency())
                        .setProductData(productData)
                        .build();

        SessionCreateParams.LineItem lineItem =
                SessionCreateParams
                        .LineItem.builder()
                        .setQuantity(1L)
                        .setPrice(String.valueOf(productReqest.getPrice())).setPriceData(priceData).build();

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl("http://localhost:8080/success")
                        .setCancelUrl("http://localhost:8080/cancel")
                        .putMetadata("orderId"+productReqest.getOrderName(),productReqest.getOrderId().toString())
                        .addLineItem(lineItem)
                        .build();


        Session session = null;
        try {
            session = Session.create(params);
            Payment payment= new Payment(productReqest.getOrderId(),session.getId());
            payment.setAmount(productReqest.getPrice());
            payment.setCurrency(productReqest.getCurrency() == null ? "GBP" : productReqest.getCurrency());
            payment.setStatus(PaymentStatus.PENDING);
            paymentRepository.save(payment);
        } catch (StripeException e) {
            //log the error
        }


        return new StripeResponse(session.getUrl(),
                "Payment session created ",
                session.getId(),
                "CREATED");


    }
}

