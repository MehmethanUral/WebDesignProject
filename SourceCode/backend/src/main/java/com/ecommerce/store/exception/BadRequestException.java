package com.ecommerce.store.exception;

/** Kullanıcının isteği iş kurallarına uymadığında fırlatılır (ör. yetersiz stok). */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
